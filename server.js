'use strict';
/*
 * نظام خطوط السير — السويدي إيجيتك
 * Employee transport-lines registration system.
 * Node 22+. Only dependency: pg (used when DATABASE_URL is set, e.g. on Render + Neon).
 * Without DATABASE_URL it keeps state in a local data.json file.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

/* ---- build id: changes whenever index.html or a shipped asset changes ---- */
const PUBLIC_DIR = path.join(__dirname, 'public');
function computeBuild(){
  try {
    const h = crypto.createHash('sha1');
    ['index.html', 'assets/app.js', 'assets/app.css'].forEach(function(f){
      try { h.update(fs.readFileSync(path.join(PUBLIC_DIR, f))); } catch (e) {}
    });
    return h.digest('hex').slice(0, 10);
  } catch (e) { return 'dev'; }
}
const BUILD = computeBuild();

const PORT = process.env.PORT || 8080;
const DATA_FILE = path.join(__dirname, 'data.json');
const SEED_FILE = path.join(__dirname, 'seed-lines.json');
const ADMIN_USER = process.env.ADMIN_USERNAME || 'ibrahim';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || '';

/* ---------------- state ---------------- */
let geoLast = 0; const geoHour = { h: 0, n: 0 };
let state = null; // { lines:[{id,name,time,price,driver,driverId,active,stops:[{id,name}]}], riders:[...], users:[...] }
let saveTimer = null;
let pgPool = null;

function uid(prefix) { return prefix + crypto.randomBytes(8).toString('hex'); }

const DEFAULT_COMPANIES = ['المتحدة للصناعات', 'الألمونيوم', 'الهندسية', 'إيجيتك', 'الاسلاك', 'بيدي وير', 'العربيه الكابلات', 'بروفيشنال'];

function seedState() {
  const seed = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
  const lines = seed.map((l, i) => ({
    id: uid('L'), name: l.sheet, time: l.time || '', price: l.price || '',
    driver: l.driver || '', driverId: l.driver_id || '',
    active: true, position: i,
    stops: l.stops.map((s, j) => ({ id: uid('S'), name: s, position: j }))
  }));
  return { lines, riders: [], users: [], seededAt: new Date().toISOString() };
}

function hashPw(pw, salt) {
  salt = salt || crypto.randomBytes(16).toString('hex');
  const h = crypto.scryptSync(String(pw), salt, 32).toString('hex');
  return salt + ':' + h;
}
function verifyPw(pw, stored) {
  try {
    const [salt, h] = String(stored).split(':');
    const calc = crypto.scryptSync(String(pw), salt, 32);
    return crypto.timingSafeEqual(calc, Buffer.from(h, 'hex'));
  } catch (e) { return false; }
}

function ensureAdmin() {
  if (!state.users.length) {
    const pass = ADMIN_PASS || crypto.randomBytes(6).toString('hex');
    state.users.push({ id: uid('U'), username: ADMIN_USER, passHash: hashPw(pass), role: 'admin', createdAt: new Date().toISOString() });
    if (!ADMIN_PASS) console.log('=== GENERATED ADMIN LOGIN ===', ADMIN_USER, '/', pass);
    saveSoon();
  }
}

/* ---------------- persistence ---------------- */
async function initPg() {
  if (!process.env.DATABASE_URL) return false;
  const { Pool } = require('pg');
  pgPool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 3 });
  await pgPool.query('CREATE TABLE IF NOT EXISTS kv (id TEXT PRIMARY KEY, data JSONB NOT NULL, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())');
  return true;
}
async function loadState() {
  if (pgPool) {
    const r = await pgPool.query("SELECT data FROM kv WHERE id='state'");
    if (r.rows.length) return r.rows[0].data;
    return null;
  }
  if (fs.existsSync(DATA_FILE)) return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  return null;
}
function saveSoon() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; saveNow().catch(e => console.error('save failed', e)); }, 400);
}
async function saveNow() {
  const snap = JSON.stringify(state);
  if (pgPool) {
    await pgPool.query("INSERT INTO kv (id,data,updated_at) VALUES ('state',$1::jsonb,now()) ON CONFLICT (id) DO UPDATE SET data=$1::jsonb, updated_at=now()", [snap]);
  } else {
    const tmp = DATA_FILE + '.tmp';
    fs.writeFileSync(tmp, snap, { mode: 0o600 });
    fs.renameSync(tmp, DATA_FILE);
  }
}

/* ---------------- sessions ---------------- */
const sessions = new Map(); // token -> {userId, exp}
function newSession(userId) {
  const t = crypto.randomBytes(24).toString('hex');
  sessions.set(t, { userId, exp: Date.now() + 30 * 24 * 3600 * 1000 });
  return t;
}
function sessionUser(req) {
  const m = /(?:^|;\s*)sid=([a-f0-9]+)/.exec(req.headers.cookie || '');
  if (!m) return null;
  const s = sessions.get(m[1]);
  if (!s || s.exp < Date.now()) return null;
  return state.users.find(u => u.id === s.userId) || null;
}

/* ---------------- http helpers ---------------- */
function readBody(req) {
  return new Promise((res, rej) => {
    let b = ''; req.on('data', c => { b += c; if (b.length > 1e6) req.destroy(); });
    req.on('end', () => { try { res(b ? JSON.parse(b) : {}); } catch (e) { rej(e); } });
    req.on('error', rej);
  });
}
function send(res, code, obj, headers) {
  const body = typeof obj === 'string' || Buffer.isBuffer(obj) ? obj : JSON.stringify(obj);
  res.writeHead(code, Object.assign({ 'Content-Type': typeof obj === 'string' ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers || {}));
  res.end(body);
}
const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 120);

/* ---- read-only report token: Bearer header only, never a query string ---- */
function reportTokenOk(req) {
  const sec = String(process.env.REPORT_TOKEN || '');
  const m = /^Bearer\s+(\S+)\s*$/i.exec(String(req.headers.authorization || ''));
  if (!sec || !m) return false;
  const a = Buffer.from(m[1]), b = Buffer.from(sec);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/* ---------------- rotating shifts (ورادي) ----------------
 * The pick is anchored to the week it was made in (see shift.js): a pick on
 * Saturday 26 Dec is that person's shift for the week of 26 Dec and first moves
 * on 2 Jan. Admin changes and resets are anchored the same way. */
const SHIFT = require('./shift');
const shiftInfo = (r) => SHIFT.shiftInfo(r, Date.now());
const shiftWeekStart = () => SHIFT.weekStart(Date.now());

/* ---- shift check-in helpers: the week is Saturday 00:00 to Thursday 23:59 (Africa/Cairo).
   Friday sits outside the week. Day keys are Cairo calendar dates (YYYY-MM-DD). */
const CAIRO_MS = 2 * 3600e3;
const cairoDay = ts => new Date((ts == null ? Date.now() : ts) + CAIRO_MS).toISOString().slice(0, 10);
const shiftWeekKey = ts => cairoDay(SHIFT.weekStart(ts == null ? Date.now() : ts));
const shiftLogsArr = () => { if (!Array.isArray(state.shiftLogs)) state.shiftLogs = []; return state.shiftLogs; };
function weekDays(weekKey) {
  const out = [];
  const base = Date.parse(weekKey + 'T00:00:00Z');
  for (let i = 0; i < 6; i++) out.push(new Date(base + i * 864e5).toISOString().slice(0, 10));
  return out;
}
const AR_DOW = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function arDay(dstr) { const d = new Date(dstr + 'T00:00:00Z'); return AR_DOW[d.getUTCDay()]; }
function regShiftOf(r) { return (r && (r.shift === 1 || r.shift === 2 || r.shift === 3)) ? r.shift : 0; }

/* ---- supervisors register themselves on a page of their own; the admin reviews and can edit or remove ---- */
const supArr = () => { if (!Array.isArray(state.supervisors)) state.supervisors = []; return state.supervisors; };
const supPhoneKey = (p) => String(p == null ? '' : p).replace(/[٠-٩]/g, d => AR_DIGITS[d]).replace(/[^0-9]/g, '');
function supWaPhone(p) {
  let d = supPhoneKey(p);
  if (!d) return '';
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0')) d = '20' + d.slice(1);
  return d;
}
const supApproved = (s) => (s.status || 'approved') === 'approved';
function supEntry(lineId) {
  return supArr().find(s => s.lineId === lineId && supApproved(s)) || null;
}
function supFor(lineId) {
  const s = supEntry(lineId);
  if (!s) return null;
  return { id: s.id, name: s.name || '', phone: s.phone || '', wa: supWaPhone(s.phone) };
}
const supOut = (s) => ({
  id: s.id, name: s.name || '', company: s.company || '', phone: s.phone || '',
  lineId: s.lineId || '', status: s.status || 'approved', createdAt: s.createdAt || '', wa: supWaPhone(s.phone)
});

/* a rider is the line's supervisor when his phone matches the approved supervisor's phone */
const isSup = (riderId, lineId) => {
  const r = state.riders.find(x => x.id === riderId);
  if (!r) return false;
  const s = supEntry(lineId);
  if (!s) return false;
  const rp = supPhoneKey(r.phone);
  return !!rp && rp === supPhoneKey(s.phone);
};


function shiftAudit(r, action, from, to, by) {
  if (!Array.isArray(state.shiftAudit)) state.shiftAudit = [];
  state.shiftAudit.push({ id: uid('SA'), at: new Date().toISOString(), action: action, riderId: r.id, name: r.name || '', code: r.code || '', from: from || 0, to: to || 0, by: by || '' });
  if (state.shiftAudit.length > 5000) state.shiftAudit.splice(0, state.shiftAudit.length - 5000);
}

/* ---- input cleaning & validation (mass registration) ---- */
function cleanName(v) {
  let s = String(v == null ? '' : v);
  s = s.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.replace(/[^\u0600-\u06FFa-zA-Z0-9 .\-']/g, '').replace(/\s+/g, ' ').trim();
  if (s.length > 120) s = s.slice(0, 120).trim();
  return s;
}
function validName(s) {
  // triple name required: at least 3 words, each word a real word (2+ letters)
  const words = s.split(' ').filter(Boolean);
  if (words.length < 3) return false;
  return words.every(w => (w.match(/[\u0600-\u06FFa-zA-Z]/g) || []).length >= 2);
}
const AR_DIGITS = { '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9', '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9' };
function cleanCode(v) {
  // codes stored in Latin digits: Arabic-Indic digits typed by the employee are converted
  return String(v == null ? '' : v).replace(/[٠-٩۰-۹]/g, d => AR_DIGITS[d])
    .replace(/\s+/g, '').replace(/[\u0000-\u001F\u007F]/g, '').slice(0, 20);
}
function validCode(s) { return /^[0-9]{2,20}$/.test(s); } // digits only; Arabic-Indic digits already converted by cleanCode

/* per-IP rate limit for public registration (60 per 10 min — generous on purpose:
   employees may register together from one office PC or shared company network) */
const regHits = new Map(); // ip -> [timestamps]
function regAllowed(req) {
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?';
  const now = Date.now(); const win = 10 * 60 * 1000;
  const arr = (regHits.get(ip) || []).filter(t => now - t < win);
  if (arr.length >= 60) { regHits.set(ip, arr); return false; } // generous: shared company networks/PCs share one IP
  arr.push(now); regHits.set(ip, arr);
  if (regHits.size > 5000) regHits.clear();
  return true;
}

/* ---- employee self-service helpers (public page) ---- */
function normNameKey(v) {
  return String(v == null ? '' : v)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}
function selfArgs(b) {
  // tolerate a triple name typed into the code field (old cached clients / autofill)
  const c = String(b && b.code != null ? b.code : '');
  const nm = String(b && b.name != null ? b.name : '');
  const looksName = /[^\d\s٠-٩۰-۹]/.test(c) && c.trim().split(/\s+/).filter(Boolean).length >= 3;
  return [looksName ? '' : c, nm || (looksName ? c : '')];
}

function selfMatch(code, name) {
  // one identifier is enough: the code, or the full triple name.
  // name matching tolerates "عبد ال" vs "عبدال" and a longer typed name whose first words match.
  const rawCode = String(code == null ? '' : code);
  const codeKey = cleanCode(rawCode);
  const rawDigits = rawCode.replace(/[٠-٩۰-۹]/g, d => AR_DIGITS[d]);
  const digitsOnly = /^[0-9]{2,20}$/.test(codeKey) && !/[^0-9\s]/.test(rawDigits.trim());
  const words = normNameKey(cleanName(name)).split(' ').filter(Boolean);
  const hasCode = digitsOnly;
  const hasName = words.length >= 3;
  if (!hasCode && !hasName) return null;
  const strip0 = x => String(x || '').replace(/^0+/, '');
  const typedNoSpace = words.join('');
  const isPrefix = (a, b) => a.length <= b.length && a.every((w, i) => b[i] === w);
  const nameHit = (r) => {
    const rw = normNameKey(r.name).split(' ').filter(Boolean);
    const rNoSpace = rw.join('');
    if (typedNoSpace && rNoSpace.indexOf(typedNoSpace) >= 0) return true; // عبدالرحمن vs عبد الرحمن
    if (isPrefix(words, rw)) return true;                                 // typed = first words of stored
    if (rw.length >= 3 && isPrefix(rw, words)) return true;               // typed longer, stored is its prefix
    return false;
  };
  const hits = state.riders.filter(r => {
    if (r.deletedAt) return false;
    if (hasCode) {
      const rc = cleanCode(r.code || '');
      if (!rc) return false;
      if (!(rc === codeKey || (strip0(rc) && strip0(rc) === strip0(codeKey)))) return false;
    }
    if (hasName && !nameHit(r)) return false;
    return true;
  });
  if (!hits.length) return null;
  if (hits.length > 1) return 'multi';
  return hits[0];
}
const selfHits = new Map(); // ip -> [timestamps]
function selfAllowed(req) {
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || '?';
  const now = Date.now(); const win = 10 * 60 * 1000;
  const arr = (selfHits.get(ip) || []).filter(t => now - t < win);
  if (arr.length >= 30) { selfHits.set(ip, arr); return false; }
  arr.push(now); selfHits.set(ip, arr);
  if (selfHits.size > 5000) selfHits.clear();
  return true;
}

/* ---------------- public API ---------------- */
function publicLines() {
  return state.lines.filter(l => l.active).sort((a, b) => a.position - b.position)
    .map(l => ({ id: l.id, name: l.name, time: l.time, carType: l.carType || '', tripStatus: l.tripStatus || '', shared: !!l.shared, stops: l.stops.map(s => ({ id: s.id, name: s.name })), officialStops: officialStopsOf(l) }));
}

/* ---------------- xlsx export (minimal, zero-dep) ---------------- */
function crc32(buf) {
  let table = crc32.t;
  if (!table) {
    table = crc32.t = new Int32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; table[n] = c; }
  }
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = (c >>> 8) ^ table[(c ^ buf[i]) & 0xFF];
  return (c ^ -1) >>> 0;
}
function makeSheetXml(rows, opts) {
  // rows: array of arrays; numbers stay numeric. opts: { title, centerCols: [colIndex, ..] }
  opts = opts || {};
  const centerCols = opts.centerCols || [];
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ncols = rows.reduce((m, r) => Math.max(m, r.length), 0);
  const dispLen = v => {
    if (typeof v === 'number') return String(v).length;
    const str = String(v == null ? '' : v); let n = 0;
    for (const ch of str) n += /[0-9a-zA-Z .:'\-\/]/.test(ch) ? 1.05 : 1.5;
    return n;
  };
  const widths = [];
  for (let ci = 0; ci < ncols; ci++) {
    let mx = 7;
    for (const r of rows) mx = Math.max(mx, dispLen(r[ci]));
    widths.push(Math.min(46, Math.max(8, Math.ceil(mx) + 2)));
  }
  (opts.wrapCols || []).forEach(ci => { widths[ci] = 80; });
  const colName = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const lastCol = colName(ncols - 1);
  const lastRow = rows.length + 1; // +1 title row above
  const cell = (ci, ri, val, st) => {
    const ref = colName(ci) + (ri + 1);
    if (typeof val === 'number') return `<c r="${ref}" s="${st}"><v>${val}</v></c>`;
    return `<c r="${ref}" s="${st}" t="inlineStr"><is><t>${esc(val)}</t></is></c>`;
  };
  let sheetRows = `<row r="1" ht="28" customHeight="1">` + widths.map((_, ci) => `<c r="${colName(ci)}1" s="4"` + (ci === 0 ? ` t="inlineStr"><is><t>${esc(opts.title || '')}</t></is></c>` : '/>')).join('') + '</row>';
  sheetRows += `<row r="2" ht="30" customHeight="1">` + (rows[0] || []).map((c, ci) => cell(ci, 1, c, 1)).join('') + '</row>';
  rows.slice(1).forEach((r, i) => {
    const wrapped = opts.wrapCols || [];
    const rowLines = Math.max(1, ...wrapped.map(ci => Math.ceil(dispLen(r[ci]) / (widths[ci] - 3))));
    sheetRows += `<row r="${i + 3}"${wrapped.length ? ` ht="${Math.max(28, rowLines * 19 + 8)}" customHeight="1"` : ''}>` + r.map((c, ci) => cell(ci, i + 2, c, wrapped.includes(ci) ? 5 : centerCols.indexOf(ci) !== -1 ? 3 : 2)).join('') + '</row>';
  });
  const colsXml = `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>`;
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" showGridLines="1" workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${colsXml}<sheetData>${sheetRows}</sheetData><autoFilter ref="A2:${lastCol}${lastRow}"/><mergeCells count="1"><mergeCell ref="A1:${lastCol}1"/></mergeCells></worksheet>`;
}

function buildXlsxMulti(sheets) {
  // sheets: [{ name, rows, opts }] -> one workbook, one worksheet per entry
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF12204A"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFB0B7C3"/></left><right style="thin"><color rgb="FFB0B7C3"/></right><top style="thin"><color rgb="FFB0B7C3"/></top><bottom style="thin"><color rgb="FFB0B7C3"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center" wrapText="1" readingOrder="2"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const wbXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name).slice(0, 31)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`;
  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
  const ctXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;
  const files = [
    ['[Content_Types].xml', ctXml], ['_rels/.rels', rootRels],
    ['xl/workbook.xml', wbXml], ['xl/_rels/workbook.xml.rels', relsXml],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, makeSheetXml(s.rows, s.opts)]),
    ['xl/styles.xml', stylesXml]
  ];
  const parts = []; let offset = 0; const central = [];
  for (const [name, content] of files) {
    const nb = Buffer.from(name, 'utf8'); const cb = Buffer.from(content, 'utf8'); const crc = crc32(cb);
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(0, 8);
    head.writeUInt16LE(0, 10); head.writeUInt16LE(0, 12); head.writeUInt32LE(crc, 14);
    head.writeUInt32LE(cb.length, 18); head.writeUInt32LE(cb.length, 22); head.writeUInt16LE(nb.length, 26); head.writeUInt16LE(0, 28);
    parts.push(head, nb, cb);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(cb.length, 20); cen.writeUInt32LE(cb.length, 24);
    cen.writeUInt16LE(nb.length, 28); cen.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([cen, nb]));
    offset += 30 + nb.length + cb.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

function buildXlsx(sheetName, rows, opts) { return buildXlsxMulti([{ name: sheetName, rows, opts }]); }

/* ---------------- time: free text allowed (hour-only like "1" or "الساعة 1") ---------------- */
function cleanTimeText(v) {
  let x = String(v == null ? '' : v).replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x6F0));
  return x.replace(/\s+/g, ' ').trim().slice(0, 20);
}
function timeSortKey(v) {
  const x = cleanTimeText(v);
  const m = x.match(/^([01]?\d|2[0-3]):([0-5]\d)/);
  if (m) return String(+m[1] * 60 + +m[2]).padStart(4, '0');
  const hh = x.match(/(?:^|\D)([01]?\d|2[0-3])(?:\D|$)/);
  if (hh) return String(+hh[1] * 60).padStart(4, '0');
  return '9999'; // unparseable free text sorts last
}

/* ---------------- admin activity log ---------------- */
function normStopKey(v) {
  return String(v == null ? '' : v)
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '') // Arabic diacritics + dagger alef + tatweel
    .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627') // alef variants -> alef
    .replace(/\u0629/g, '\u0647') // teh marbuta -> heh
    .replace(/\u0649/g, '\u064A') // alef maqsura -> yeh
    .replace(/\s+/g, ' ').trim().toLowerCase();
}

// add an employee-typed station to a line if it is not already there (normalised dedupe)
function ensureStop(line, stopName) {
  const key = normStopKey(stopName);
  if (!key || !line) return;
  if (line.stops.some(st => normStopKey(st.name) === key)) return;
  const pos = line.stops.reduce((m, st) => Math.max(m, st.position || 0), -1) + 1;
  line.stops.push({ id: uid('S'), name: stopName, position: pos });
  logAction('\u0625\u0636\u0627\u0641\u0629 \u0645\u063D\u0637\u0629', { name: '', code: '', lineId: line.id }, stopName);
}

/* ---------------- official stops per line (Ibrahim's stops sheet) ----------------
   Read-only reference data: it only tells the app which stops are official for a line
   (registration picker + mismatch report). It never writes to lines, riders or storage. */
let OFFICIAL_STOPS = {};
try {
  const of = path.join(__dirname, 'stops-official.json');
  if (fs.existsSync(of)) OFFICIAL_STOPS = JSON.parse(fs.readFileSync(of, 'utf8')).lines || {};
} catch (e) { OFFICIAL_STOPS = {}; }
function officialStopsOf(line) {
  if (!line) return [];
  if (Array.isArray(line.officialStops)) return line.officialStops;
  const x = OFFICIAL_STOPS[line.id];
  return (x && Array.isArray(x.stops)) ? x.stops : [];
}

function logAction(action, r, details) {
  if (!Array.isArray(state.log)) state.log = [];
  const lineName = (state.lines.find(l => l.id === r.lineId) || {}).name || '';
  state.log.push({ id: uid('G'), at: new Date().toISOString(), action, riderName: r.name || '', code: r.code || '', line: lineName, details: details || '' });
  if (state.log.length > 500) state.log.splice(0, state.log.length - 500);
}

/* ---------------- routes ---------------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };

async function handle(req, res) {
  const u = new URL(req.url, 'http://x');
  const p = u.pathname;

  if (p === '/api/health') return send(res, 200, { ok: true });

  // public: active lines + stops
  if (p === '/api/public/lines') return send(res, 200, { lines: publicLines(), companies: state.companies });

  // public: register
  /* ---- employee self-service: find my own registration by code + triple name ---- */
  /* status for a code this device already holds: only the shift kind, nothing else */
  if (p === '/api/public/kind' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const code = cleanCode(b && b.code);
    if (!validCode(code)) return send(res, 200, { found: false });
    const s0 = x => String(x || '').replace(/^0+/, '');
    const m = state.riders.find(r => cleanCode(r.code) === code || (s0(r.code) && s0(r.code) === s0(code)));
    if (!m) return send(res, 200, { found: false });
    return send(res, 200, { found: true, kind: m.kind === 'flex' ? 'flex' : 'fixed' });
  }

  if (p === '/api/public/my-line' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const m = selfMatch(...selfArgs(b));
    if (m === 'multi') {
      const rq = String(b.code == null ? '' : b.code).replace(/[٠-٩۰-۹]/g, d => AR_DIGITS[d]);
      return send(res, 200, { found: false, multi: true, code: /^[0-9]{2,20}$/.test(cleanCode(b.code)) && !/[^0-9\s]/.test(rq.trim()) });
    }
    if (!m) return send(res, 200, { found: false });
    const line = state.lines.find(l => l.id === m.lineId) || {};
    const off = officialStopsOf(line);
    const stops = off.length ? off.slice() : line.stops.map(st => st.name);
    return send(res, 200, {
      found: true,
      name: m.name, code: m.code,
      line: line.name || '', stop: m.stopName || '', time: m.time || '',
      kind: m.kind || 'fixed', stops,
      locked: !!m.selfLocked, editedAt: m.selfEditedAt || '',
      pending: (function(){ const q = (state.requests || []).find(x => x.riderId === m.id && x.status === 'pending'); return q ? { id: q.id, toLine: q.toLine, toStop: q.toStop, at: q.at } : null; })(),
      stopInList: stops.some(x => normStopKey(x) === normStopKey(m.stopName || '')),
      shift: shiftInfo(m), shiftPickedAt: m.shiftPickedAt || '', shiftPickedBy: m.shiftPickedBy || ''
    });
  }
  /* ---- employee picks his current shift once, then it is locked ---- */
  if (p === '/api/public/my-shift' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const m = selfMatch(...selfArgs(b));
    if (m === 'multi' || !m) return send(res, 200, { ok: false, error: m === 'multi' ? 'multi' : 'nf' });
    const n = Number(b.shift);
    if (!(n === 1 || n === 2 || n === 3)) return send(res, 400, { ok: false, error: 'shift' });
    if (m.shift === 1 || m.shift === 2 || m.shift === 3) return send(res, 200, { ok: false, error: 'locked', shift: shiftInfo(m) });
    m.shift = n;
    m.shiftPickedAt = new Date().toISOString();
    m.shiftPickedBy = 'employee';
    shiftAudit(m, 'pick', 0, n, 'employee');
    logAction('اختيار وردية (الموظف)', m, 'الوردية: ' + n);
    saveSoon();
    return send(res, 200, { ok: true, shift: shiftInfo(m) });
  }
  if (p === '/api/public/my-stop' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const m = selfMatch(...selfArgs(b));
    if (m === 'multi' || !m) return send(res, 200, { ok: false, error: m === 'multi' ? 'multi' : 'nf' });
    if (m.selfLocked) return send(res, 200, { ok: false, error: 'locked' });
    const curLine = state.lines.find(l => l.id === m.lineId);
    /* optional line change: the employee moves to another ACTIVE line.
       the station is always validated against the NEW line's list, never carried over. */
    let line = curLine;
    if (b.lineId !== undefined && clean(b.lineId, 40) !== m.lineId) {
      line = state.lines.find(l => l.id === clean(b.lineId, 40) && l.active);
      if (!line) return send(res, 400, { ok: false, error: 'line' });
    }
    if (!line) return send(res, 200, { ok: false, error: 'nf' });
    const off = officialStopsOf(line);
    const list = off.length ? off.slice() : line.stops.map(st => st.name);
    const typed = cleanName(b.stop);
    const want = normStopKey(typed);
    const official = list.find(x => normStopKey(x) === want);
    if (!official && typed.length < 2) return send(res, 400, { ok: false, error: 'stopPick' });
    const lineChanged = !!(curLine && line.id !== curLine.id);
    /* moving to a line that has an official list: the station must be one of its stops */
    if (lineChanged && off.length && !official) return send(res, 400, { ok: false, error: 'stopPick' });
    const hit = official || typed;
    const old = String(m.stopName || '');
    const oldLine = curLine ? (curLine.name || '') : '';
    if (!lineChanged && normStopKey(old) === normStopKey(hit)) return send(res, 200, { ok: true, unchanged: true, stop: old, line: oldLine });
    if (lineChanged) m.lineId = line.id;
    m.stopName = hit;
    const st = line.stops.find(x => normStopKey(x.name) === normStopKey(hit));
    m.stopId = st ? st.id : '';
    m.selfEditedAt = new Date().toISOString();
    m.selfLocked = true;
    logAction(lineChanged ? 'تعديل خط (الموظف)' : 'تعديل نقطة (الموظف)', m,
      (lineChanged ? 'الخط: «' + oldLine + '» ← «' + (line.name || '') + '» • ' : '') + 'المحطة: «' + old + '» ← «' + hit + '»');
    saveSoon();
    return send(res, 200, { ok: true, stop: hit, official: !!official, line: line.name || '', time: m.time || '', lineChanged });
  }

  /* ---- employee change request: after the one free edit is used ---- */
  if (p === '/api/public/my-request' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const m = selfMatch(...selfArgs(b));
    if (m === 'multi' || !m) return send(res, 200, { ok: false, error: m === 'multi' ? 'multi' : 'nf' });
    if (!m.selfLocked) return send(res, 200, { ok: false, error: 'notlocked' });
    const line = state.lines.find(l => l.id === clean(b.lineId, 40) && l.active);
    if (!line) return send(res, 400, { ok: false, error: 'line' });
    const off = officialStopsOf(line);
    const typed = cleanName(b.stop);
    const official = off.find(x => normStopKey(x) === normStopKey(typed));
    if (!official && typed.length < 2) return send(res, 400, { ok: false, error: 'stopPick' });
    if (off.length && !official) return send(res, 400, { ok: false, error: 'stopPick' });
    const hit = official || typed;
    if (!Array.isArray(state.requests)) state.requests = [];
    /* one pending request per rider: the newest replaces the older one */
    state.requests = state.requests.filter(q => !(q.riderId === m.id && q.status === 'pending'));
    const curLine = state.lines.find(l => l.id === m.lineId) || {};
    state.requests.push({
      id: uid('RQ'), at: new Date().toISOString(), status: 'pending',
      riderId: m.id, name: m.name || '', code: m.code || '',
      fromLineId: m.lineId || '', fromLine: curLine.name || '', fromStop: m.stopName || '',
      toLineId: line.id, toLine: line.name || '', toStop: hit, official: !!official
    });
    if (state.requests.length > 300) state.requests.splice(0, state.requests.length - 300);
    saveSoon();
    return send(res, 200, { ok: true, pending: true, toLine: line.name || '', toStop: hit });
  }

  if (p === '/api/public/register' && req.method === 'POST') {
    if (!regAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const line = state.lines.find(l => l.id === clean(b.lineId, 40) && l.active);
    if (!line) return send(res, 400, { error: 'line' });
    const stopName = cleanName(b.stopName);
    if (stopName.length < 2) return send(res, 400, { error: 'stop' });
    const off1 = officialStopsOf(line);
    const btime = cleanTimeText(b.time);
    if (!btime) return send(res, 400, { error: 'time' });
    const name = cleanName(b.name);
    if (!validName(name)) return send(res, 400, { error: 'name' });
    const company = cleanName(b.company);
    if (!state.companies.includes(company)) return send(res, 400, { error: 'company' });
    const isProf = company === 'بروفيشنال'; // professional riders have no employee code; they write the company they work for instead
    const code = isProf ? cleanName(b.code || '') : cleanCode(b.code || '');
    if (!isProf && !validCode(code)) return send(res, 400, { error: 'code' });
    if (isProf && code.length < 2) return send(res, 400, { error: 'code' });
    const phone = clean(b.phone, 24);
    const department = cleanName(b.department);
    if (department.length < 2) return send(res, 400, { error: 'department' });
    const kind = b.kind === 'flex' ? 'flex' : 'fixed';
    let line2Name = '', line2Id = '', stop2 = '', btime2 = '', line3Name = '', line3Id = '', stop3 = '', btime3 = '';
    let l2 = null, l3 = null;
    if (kind === 'flex') {
      l2 = state.lines.find(l => l.id === clean(b.line2Id, 40) && l.active);
      if (!l2) return send(res, 400, { error: 'line2' });
      line2Id = l2.id; line2Name = l2.name;
      stop2 = cleanName(b.stop2);
      if (stop2.length < 2) return send(res, 400, { error: 'stop2' });
      const off2 = officialStopsOf(l2);
      btime2 = cleanTimeText(b.time2);
      if (!btime2) return send(res, 400, { error: 'time2' });
      l3 = state.lines.find(l => l.id === clean(b.line3Id, 40) && l.active);
      if (!l3) return send(res, 400, { error: 'line3' });
      line3Id = l3.id; line3Name = l3.name;
      stop3 = cleanName(b.stop3);
      if (stop3.length < 2) return send(res, 400, { error: 'stop3' });
      const off3 = officialStopsOf(l3);
      btime3 = cleanTimeText(b.time3);
      if (!btime3) return send(res, 400, { error: 'time3' });
    }
    const dup = code && !isProf && state.riders.find(r => !r.deletedAt && r.code === code && r.company !== 'بروفيشنال');
    if (dup) {
      const dl = state.lines.find(l => l.id === dup.lineId);
      return send(res, 409, { error: 'dup', line: dl ? dl.name : '' });
    }
    const rider = { id: uid('R'), lineId: line.id, stopId: '', stopName, time: btime, name, code, company, department, rtype: 'employee', kind, line2Id, stop2, time2: btime2, line3Id, stop3, time3: btime3, createdAt: new Date().toISOString() };
    ensureStop(line, stopName);
    if (l2) ensureStop(l2, stop2);
    if (l3) ensureStop(l3, stop3);
    if (phone) rider.phone = phone;
    state.riders.push(rider); saveSoon();
    return send(res, 200, { ok: true, line: line.name, stop: stopName, time: btime, line2: line2Name, stop2, time2: btime2, line3: line3Name, stop3, time3: btime3 });
  }

  // auth
  if (p === '/api/login' && req.method === 'POST') {
    const b = await readBody(req);
    const uname = clean(b.username, 60).toLowerCase();
    const user = state.users.find(x => String(x.username || '').trim().toLowerCase() === uname);
    if (!user || !verifyPw(b.password || '', user.passHash)) return send(res, 401, { error: 'bad' });
    const wantRole = String(b.role || '').trim();
    if (wantRole && wantRole !== (user.role || 'admin')) return send(res, 401, { error: 'bad' });
    const t = newSession(user.id);
    return send(res, 200, { ok: true, name: user.username, role: user.role || 'admin' }, { 'Set-Cookie': `sid=${t}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${30 * 24 * 3600}; Secure` });
  }
  if (p === '/api/logout' && req.method === 'POST') {
    const m = /(?:^|;\s*)sid=([a-f0-9]+)/.exec(req.headers.cookie || '');
    if (m) sessions.delete(m[1]);
    return send(res, 200, { ok: true }, { 'Set-Cookie': 'sid=; Path=/; HttpOnly; Max-Age=0' });
  }
  if (p === '/api/me') {
    const user = sessionUser(req);
    return send(res, 200, { user: user ? { name: user.username, role: user.role } : null });
  }

  // admin APIs
  const user = sessionUser(req);
  const needAdmin = () => { if (!user) { send(res, 401, { error: 'auth' }); return false; } return true; };
  const needWrite = () => { if (!needAdmin()) return false; if (user && user.role === 'viewer') { send(res, 403, { error: 'ro' }); return false; } return true; };

  /* ---------------- سجل الخطوط اليومي (daily line log) ----------------
     Additive only. state.lineLog = { pick:[lineId], entries:{ 'YYYY-MM-DD': { lineId: {1:'06:12',2:'',3:'',m:true} } } }.
     It never reads or writes riders, lines, users or any registration data. */
  const LL_SHIFT_NAMES = ['وردية أولى', 'وردية ثانية', 'وردية ثالثة'];
  const LL_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const llGuard = () => (reportTokenOk(req) ? true : needAdmin());
  const llReadOnly = () => !!(user && user.role === 'viewer') && !reportTokenOk(req);
  const llOkDate = s => /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(String(s || ''));
  const llOkMonth = s => /^[0-9]{4}-[0-9]{2}$/.test(String(s || ''));
  const llStore = () => {
    if (!state.lineLog || typeof state.lineLog !== 'object') state.lineLog = { pick: [], entries: {} };
    if (!Array.isArray(state.lineLog.pick)) state.lineLog.pick = [];
    if (!state.lineLog.entries || typeof state.lineLog.entries !== 'object') state.lineLog.entries = {};
    return state.lineLog;
  };
  const llActive = () => state.lines.filter(l => l.active !== false).sort((a, b) => (a.position || 0) - (b.position || 0));
  const llChosen = () => {
    const st = llStore();
    const act = llActive();
    const byId = new Map(act.map(l => [l.id, l]));
    const out = st.pick.map(id => byId.get(id)).filter(Boolean);
    return out.length ? out : act;
  };
  const llEntryOf = (date, lineId, create) => {
    const st = llStore();
    if (!st.entries[date]) { if (!create) return null; st.entries[date] = {}; }
    if (!st.entries[date][lineId]) { if (!create) return null; st.entries[date][lineId] = {}; }
    return st.entries[date][lineId];
  };
  const llNormTime = v => {
    const x = cleanTimeText(v);
    if (!x) return '';
    const m = /^([01]?[0-9]|2[0-3])[:.]([0-5][0-9])$/.exec(x);
    if (m) return String(+m[1]).padStart(2, '0') + ':' + m[2];
    const h = /^([01]?[0-9]|2[0-3])$/.exec(x);
    if (h) return String(+h[1]).padStart(2, '0') + ':00';
    return x.slice(0, 5);
  };
  function llMonthDays(mstr) {
    const y = +mstr.slice(0, 4), mo = +mstr.slice(5, 7);
    const last = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    const out = [];
    for (let i = 1; i <= last; i++) {
      const ds = mstr + '-' + String(i).padStart(2, '0');
      out.push({ d: ds, num: i, name: arDay(ds) });
    }
    return out;
  }
  const llDateLabel = ds => arDay(ds) + ' ' + (+ds.slice(8, 10)) + ' ' + LL_MONTHS[(+ds.slice(5, 7)) - 1] + ' ' + ds.slice(0, 4);
  const llMonthLabel = mstr => LL_MONTHS[(+mstr.slice(5, 7)) - 1] + ' ' + mstr.slice(0, 4);

  if (p === '/api/admin/line-log' && req.method === 'GET') {
    if (!llGuard()) return;
    const today = cairoDay();
    const qd = u.searchParams.get('date') || '';
    const date = (llOkDate(qd) && qd <= today) ? qd : today;
    const qm = u.searchParams.get('month') || '';
    const month = llOkMonth(qm) ? qm : date.slice(0, 7);
    const days = llMonthDays(month);
    const chosen = llChosen();
    const dayRow = llStore().entries[date] || {};
    let nShifts = 0, nMissed = 0;
    const lines = chosen.map(l => {
      const e = dayRow[l.id] || {};
      const sh = { 1: e[1] || '', 2: e[2] || '', 3: e[3] || '' };
      if (e.m) nMissed++;
      if (sh[1]) nShifts++;
      if (sh[2]) nShifts++;
      if (sh[3]) nShifts++;
      return { id: l.id, name: l.name, shifts: sh, missed: !!e.m };
    });
    const monthCells = {};
    chosen.forEach(l => { monthCells[l.id] = {}; });
    days.forEach(dd => {
      const row = llStore().entries[dd.d];
      if (!row) return;
      chosen.forEach(l => {
        const e = row[l.id];
        if (!e) return;
        const o = {};
        if (e[1]) o[1] = e[1];
        if (e[2]) o[2] = e[2];
        if (e[3]) o[3] = e[3];
        if (e.m) o.m = true;
        if (Object.keys(o).length) monthCells[l.id][dd.num] = o;
      });
    });
    return send(res, 200, {
      today: today, date: date, dateLabel: llDateLabel(date),
      month: month, monthLabel: llMonthLabel(month),
      counts: { lines: lines.length, shifts: nShifts, missed: nMissed },
      lines: lines, days: days, monthCells: monthCells,
      pick: llStore().pick.slice(),
      allActive: llActive().map(l => ({ id: l.id, name: l.name })),
      canWrite: !llReadOnly()
    });
  }

  if (p === '/api/admin/line-log/set' && req.method === 'POST') {
    if (!llGuard()) return;
    if (llReadOnly()) return send(res, 403, { error: 'ro' });
    const b = await readBody(req);
    const date = clean(b.date, 10);
    if (!llOkDate(date)) return send(res, 400, { error: 'date' });
    if (date > cairoDay()) return send(res, 400, { error: 'future' });
    const line = state.lines.find(l => l.id === String(b.lineId || ''));
    if (!line) return send(res, 404, { error: 'line' });
    const e = llEntryOf(date, line.id, true);
    if (typeof b.missed === 'boolean') {
      if (b.missed) { e.m = true; delete e[1]; delete e[2]; delete e[3]; }
      else delete e.m;
    } else {
      const sh = Number(b.shift);
      if (!(sh === 1 || sh === 2 || sh === 3)) return send(res, 400, { error: 'shift' });
      const t = llNormTime(b.time);
      if (t) { e[sh] = t; delete e.m; } else delete e[sh];
    }
    const st = llStore();
    if (!e[1] && !e[2] && !e[3] && !e.m) {
      delete st.entries[date][line.id];
      if (!Object.keys(st.entries[date]).length) delete st.entries[date];
    }
    await saveNow();
    const saved = (llStore().entries[date] || {})[line.id] || {};
    return send(res, 200, { ok: true, date: date, lineId: line.id, entry: saved });
  }

  if (p === '/api/admin/line-log/lines' && req.method === 'POST') {
    if (!llGuard()) return;
    if (llReadOnly()) return send(res, 403, { error: 'ro' });
    const b = await readBody(req);
    const ids = Array.isArray(b.ids) ? b.ids.map(x => String(x)) : [];
    const act = new Set(llActive().map(l => l.id));
    const pick = [];
    ids.forEach(id => { if (act.has(id) && pick.indexOf(id) < 0) pick.push(id); });
    const st = llStore();
    st.pick = pick;
    await saveNow();
    return send(res, 200, { ok: true, pick: st.pick, lines: llChosen().length });
  }

  if (p === '/api/admin/line-log.xlsx' && req.method === 'GET') {
    if (!llGuard()) return;
    const qm = u.searchParams.get('month') || '';
    const month = llOkMonth(qm) ? qm : cairoDay().slice(0, 7);
    const days = llMonthDays(month);
    const chosen = llChosen();
    const rows = [['التاريخ', 'اليوم', 'الخط', 'الوردية', 'الوقت']];
    let nShifts = 0, nMissed = 0;
    days.forEach(dd => {
      const row = llStore().entries[dd.d] || {};
      chosen.forEach(l => {
        const e = row[l.id];
        if (!e) return;
        if (e.m) { nMissed++; rows.push([dd.d, dd.name, l.name, 'مجاش', '']); return; }
        [1, 2, 3].forEach(k => {
          if (e[k]) { nShifts++; rows.push([dd.d, dd.name, l.name, LL_SHIFT_NAMES[k - 1], e[k]]); }
        });
      });
    });
    const title = 'سجل الخطوط — ' + llMonthLabel(month) + ' · ' + chosen.length + ' خط · '
      + nShifts + ' وردية مسجّلة · ' + nMissed + ' مجاش';
    const buf = buildXlsx('سجل الخطوط', rows, { title: title, centerCols: [0, 1, 3, 4] });
    res.writeHead(200, { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename="line-log-' + month + '.xlsx"' });
    return res.end(buf);
  }

  if (p === '/api/admin/lines') {
    if (!needAdmin()) return;
    const out = state.lines.slice().sort((a, b) => a.position - b.position).map(l => ({
      id: l.id, name: l.name, time: l.time, driver: l.driver, driverId: l.driverId, active: l.active, capacity: l.capacity || 0,
      carType: l.carType || '', tripStatus: l.tripStatus || '', shared: !!l.shared,
      stops: l.stops.map(s => ({ id: s.id, name: s.name })), officialStops: officialStopsOf(l),
      riders: state.riders.filter(r => !r.deletedAt && r.lineId === l.id).map(r => {
        const st = l.stops.find(s => s.id === r.stopId);
        const l2n = (state.lines.find(x => x.id === r.line2Id) || {}).name || '';
        const l3n = (state.lines.find(x => x.id === r.line3Id) || {}).name || '';
        return { id: r.id, lineId: l.id, name: r.name, code: r.code, phone: r.phone || '', supervisor: isSup(r.id, l.id), company: r.company || '', department: r.department || '', stop: r.stopName || (st ? st.name : ''), stopPos: st ? st.position : 999, kind: r.kind, rtype: r.rtype || 'employee', shift: (r.shift === 1 || r.shift === 2 || r.shift === 3) ? r.shift : 0, shiftPickedAt: r.shiftPickedAt || '', line2Id: r.line2Id || '', line3Id: r.line3Id || '', selfLocked: !!r.selfLocked, selfEditedAt: r.selfEditedAt || '', time: r.time || '', line2: l2n, stop2: r.stop2 || '', time2: r.time2 || '', line3: l3n, stop3: r.stop3 || '', time3: r.time3 || '', createdAt: r.createdAt };
      }).sort((a, b) => a.stopPos - b.stopPos || a.createdAt.localeCompare(b.createdAt))
    }));
    return send(res, 200, { lines: out, companies: state.companies });
  }

  // ---- rotating shifts: counts for the admin screen + per-person override (audited)
  if (p === '/api/admin/shifts') {
    if (!needAdmin()) return;
    const live = state.riders.filter(r => !r.deletedAt);
    const flex = live.filter(r => r.kind === 'flex');
    const fixedR = live.filter(r => r.kind !== 'flex');
    const has = r => (r.shift === 1 || r.shift === 2 || r.shift === 3);
    const picked = live.filter(has);
    const dist = [0, 0, 0], flexDist = [0, 0, 0], fixedDist = [0, 0, 0], nextDist = [0, 0, 0];
    flex.filter(has).forEach(r => { const s = shiftInfo(r); dist[s.now - 1]++; flexDist[s.now - 1]++; nextDist[s.next - 1]++; });
    fixedR.filter(has).forEach(r => { const s = shiftInfo(r); dist[s.now - 1]++; fixedDist[s.now - 1]++; });
    return send(res, 200, {
      anchor: new Date(shiftWeekStart()).toISOString(), weekStart: new Date(shiftWeekStart()).toISOString(),
      total: live.length, flex: flex.length, fixed: fixedR.length,
      picked: picked.length, notPicked: live.length - picked.length,
      flexPicked: flex.filter(has).length, flexNotPicked: flex.filter(r => !has(r)).length,
      fixedPicked: fixedR.filter(has).length, fixedNotPicked: fixedR.filter(r => !has(r)).length,
      dist: dist, flexDist: flexDist, fixedDist: fixedDist, nextDist: nextDist,
      audit: (state.shiftAudit || []).slice(-200).reverse()
    });
  }
  if (p === '/api/admin/shift/set' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const r = state.riders.find(x => x.id === clean(b.riderId, 40) && !x.deletedAt);
    if (!r) return send(res, 400, { error: 'nf' });
    const n = Number(b.shift);
    if (!(n === 0 || n === 1 || n === 2 || n === 3)) return send(res, 400, { error: 'shift' });
    const from = (r.shift === 1 || r.shift === 2 || r.shift === 3) ? r.shift : 0;
    if (n === 0) { delete r.shift; delete r.shiftPickedAt; delete r.shiftPickedBy; }
    else { r.shift = n; r.shiftPickedAt = new Date().toISOString(); r.shiftPickedBy = 'admin'; }
    shiftAudit(r, n === 0 ? 'admin-clear' : 'admin-set', from, n, user.username);
    logAction(n === 0 ? 'فتح اختيار الوردية' : 'تعديل وردية (مسؤول)', r, 'الوردية: ' + (from || '—') + ' ← ' + (n || '—'));
    saveSoon();
    return send(res, 200, { ok: true, shift: shiftInfo(r) });
  }

  // ---- shift check-in: the shift each employee actually worked, once-only registration,
  // and swap requests that need the admin's approval before anything changes.
  const swapState = () => {
    if (!state.swap || typeof state.swap !== 'object') state.swap = { mode: 'off', lineId: '' };
    if (['off', 'all', 'line'].indexOf(state.swap.mode) < 0) state.swap.mode = 'off';
    return state.swap;
  };
  const swapOpenFor = (r) => {
    const s = swapState();
    if (s.mode === 'all') return true;
    if (s.mode === 'line') return !!s.lineId && r.lineId === s.lineId;
    return false;
  };
  const swapRequests = () => { if (!Array.isArray(state.swapRequests)) state.swapRequests = []; return state.swapRequests; };

  /* ---- daily line report (read-only, Bearer token from REPORT_TOKEN) ----
   * Aggregates only: line name, first boarding time, registered count.
   * No employee records, no caching, not linked from any page. */
  if (p === '/api/report/daily' && req.method === 'GET') {
    if (!reportTokenOk(req)) return send(res, 401, { error: 'auth' });
    const rows = state.lines.filter(l => l.active).sort((x, y) => (x.position || 0) - (y.position || 0)).map(l => ({
      line: l.name || '',
      firstBoardingTime: l.time || '',
      registeredCount: state.riders.filter(r => !r.deletedAt && r.lineId === l.id).length
    }));
    return send(res, 200, { generatedAt: new Date().toISOString(), lines: rows });
  }

  /* ---- shift audit rows (read-only, Bearer token from REPORT_TOKEN) ----
   * Same rows the admin shift screen returns under "audit": the last 500
   * pick/change records. No employee records beyond name + code, no caching. */
  if (p === '/api/report/shift-audit' && req.method === 'GET') {
    if (!reportTokenOk(req)) return send(res, 401, { error: 'auth' });
    const all = Array.isArray(state.shiftAudit) ? state.shiftAudit : [];
    const entries = all.slice(-500).reverse().map(a => ({
      at: a.at || '', action: a.action || '', name: a.name || '', code: a.code || '',
      from: a.from || 0, to: a.to || 0, by: a.by || ''
    }));
    return send(res, 200, { generatedAt: new Date().toISOString(), count: all.length, entries: entries });
  }

  if (p === '/api/public/shift-log' && req.method === 'GET') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const m = selfMatch(clean(u.searchParams.get('code'), 40), clean(u.searchParams.get('name'), 80));
    if (m === 'multi' || !m) return send(res, 200, { ok: false, error: m === 'multi' ? 'multi' : 'nf' });
    const week = shiftWeekKey();
    const info = shiftInfo(m);
    const mine = shiftLogsArr().filter(x => x.riderId === m.id && x.week === week).sort((a, b2) => a.day.localeCompare(b2.day));
    const line = state.lines.find(l => l.id === m.lineId) || {};
    return send(res, 200, {
      ok: true, name: m.name || '', code: m.code || '', line: line.name || '',
      week: week, days: weekDays(week), today: cairoDay(),
      registered: regShiftOf(m), expected: info.now || 0, swapOpen: swapOpenFor(m),
      kind: m.kind === 'flex' ? 'flex' : 'fixed', picked: info.picked || 0, next: info.next || 0,
      supervisor: null, /* employees see only the admin's own contact */
      logs: mine.map(x => ({ day: x.day, shift: x.shift, prev: x.prev, changed: !!x.changed, approved: !!x.approved, at: x.at }))
    });
  }
  if (p === '/api/public/shift-log' && req.method === 'POST') {
    if (!selfAllowed(req)) return send(res, 429, { error: 'rate' });
    const b = await readBody(req);
    const m = selfMatch(...selfArgs(b));
    if (m === 'multi' || !m) return send(res, 200, { ok: false, error: m === 'multi' ? 'multi' : 'nf' });
    const day = cairoDay();
    const week = shiftWeekKey();
    const expected = shiftInfo(m).now || 0;
    /* a ثابت employee registers against his own fixed shift; he has to write it once first */
    if (!expected) return send(res, 200, { ok: false, error: 'nopick' });
    const wanted = Number(b.shift);
    const n = (wanted === 1 || wanted === 2 || wanted === 3) ? wanted : expected;
    if (!n) return send(res, 400, { ok: false, error: 'shift' });
    const logs = shiftLogsArr();
    /* the registered shift never changes here: a different shift becomes a swap request */
    if (n !== expected) {
      if (!swapOpenFor(m)) return send(res, 200, { ok: false, error: 'swap_closed', expected: expected });
      const reqRec = {
        id: uid('SW'), at: new Date().toISOString(), day: day, week: week,
        riderId: m.id, name: m.name || '', code: m.code || '', lineId: m.lineId || '',
        from: expected, to: n, partnerName: clean(b.partner, 60), partnerCode: clean(b.partnerCode, 40),
        status: 'pending', decidedAt: '', decidedBy: ''
      };
      const all = swapRequests();
      all.push(reqRec);
      if (all.length > 5000) all.splice(0, all.length - 5000);
      saveSoon();
      return send(res, 200, { ok: true, pending: true, request: { id: reqRec.id, from: expected, to: n, day: day } });
    }
    const prevRec = logs.filter(x => x.riderId === m.id && x.day === day).pop();
    if (prevRec) return send(res, 200, { ok: true, already: true, day: day, shift: prevRec.shift });
    logs.push({
      id: uid('SL'), at: new Date().toISOString(), day: day, week: week,
      riderId: m.id, name: m.name || '', code: m.code || '', lineId: m.lineId || '',
      shift: n, prev: expected, changed: false
    });
    if (logs.length > 20000) logs.splice(0, logs.length - 20000);
    saveSoon();
    return send(res, 200, { ok: true, day: day, week: week, shift: n, prev: expected, changed: false });
  }
  if (p === '/api/admin/swap') {
    if (!needAdmin()) return;
    const st = swapState();
    const all = swapRequests();
    return send(res, 200, {
      state: { mode: st.mode, lineId: st.lineId || '' },
      lines: state.lines.filter(l => l.active !== false).map(l => ({ id: l.id, name: l.name })),
      pending: all.filter(x => x.status === 'pending').sort((a, b2) => String(b2.at).localeCompare(String(a.at))),
      decided: all.filter(x => x.status !== 'pending').sort((a, b2) => String(b2.at).localeCompare(String(a.at))).slice(0, 100)
    });
  }
  if (p === '/api/admin/swap/set' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const mode = String(b.mode || 'off');
    if (['off', 'all', 'line'].indexOf(mode) < 0) return send(res, 400, { error: 'mode' });
    const st = swapState();
    st.mode = mode;
    st.lineId = mode === 'line' ? clean(b.lineId, 40) : '';
    if (mode === 'line' && !st.lineId) return send(res, 400, { error: 'line' });
    logAction('فتح/قفل التبديل', { lineId: st.lineId || '', name: '', code: '' }, mode === 'off' ? 'مقفول' : (mode === 'all' ? 'كل الخطوط' : 'خط: ' + ((state.lines.find(l => l.id === st.lineId) || {}).name || st.lineId)));
    saveSoon();
    return send(res, 200, { ok: true, state: { mode: st.mode, lineId: st.lineId } });
  }
  if (p === '/api/admin/swap/decide' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const rec = swapRequests().find(x => x.id === clean(b.id, 40));
    if (!rec) return send(res, 400, { error: 'nf' });
    if (rec.status !== 'pending') return send(res, 400, { error: 'done' });
    const approve = !!b.approve;
    rec.status = approve ? 'approved' : 'rejected';
    rec.decidedAt = new Date().toISOString();
    rec.decidedBy = user.username;
    if (approve) {
      const logs = shiftLogsArr();
      logs.push({
        id: uid('SL'), at: rec.decidedAt, day: rec.day, week: rec.week,
        riderId: rec.riderId, name: rec.name, code: rec.code, lineId: rec.lineId,
        shift: rec.to, prev: rec.from, changed: true, approved: true, by: user.username
      });
      if (logs.length > 20000) logs.splice(0, logs.length - 20000);
    }
    logAction(approve ? 'موافقة على تبديل' : 'رفض تبديل', { lineId: rec.lineId || '', name: rec.name || '', code: rec.code || '' }, 'من ' + rec.from + ' إلى ' + rec.to + ' · ' + rec.day);
    saveSoon();
    return send(res, 200, { ok: true, status: rec.status });
  }
  if (p === '/api/admin/shift/week') {
    if (!needAdmin()) return;
    const qw = u.searchParams.get('week') || '';
    const week = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(qw) ? qw : shiftWeekKey();
    const logs = shiftLogsArr().filter(x => x.week === week);
    const today = cairoDay();
    const live = state.riders.filter(r => !r.deletedAt);
    const rows = live.map(r => {
      const line = state.lines.find(l => l.id === r.lineId) || {};
      const st = (line.stops || []).find(s => s.id === r.stopId);
      const mine = logs.filter(x => x.riderId === r.id).sort((a, b2) => a.day.localeCompare(b2.day));
      const todayRec = mine.filter(x => x.day === today).pop();
      const last = mine.slice().reverse().find(x => x.changed) || null;
      const kind = r.kind === 'flex' ? 'flex' : 'fixed';
      const hasShift = (r.shift === 1 || r.shift === 2 || r.shift === 3);
      return {
        id: r.id, name: r.name || '', code: r.code || '', department: r.department || '',
        line: line.name || '', station: r.stopName || (st ? st.name : ''), time: r.time || '',
        kind: kind, rotates: kind === 'flex',
        expected: shiftInfo(r).now || 0, registered: todayRec ? todayRec.shift : 0,
        supervisor: (function(){ const s = supFor(r.lineId, shiftInfo(r).now || 0); return s ? { name: s.name || '', phone: s.phone || '', wa: supWaPhone(s.phone) } : null; })(),
        changed: !!(todayRec && todayRec.changed),
        lastChange: last ? { day: last.day, from: last.prev, to: last.shift, at: last.at } : null,
        /* a ثابت employee who has not written his fixed shift yet is not "missing" - he has nothing to be checked against */
        status: (kind === 'fixed' && !hasShift) ? 'noshift' : (todayRec ? (todayRec.changed ? 'changed' : 'logged') : 'missing')
      };
    });
    /* the next-week roster: what every shift block looks like when the rotation moves on Saturday.
       ثابت keeps his own shift; ورادي moves one step. */
    const nextStart = shiftWeekStart() + SHIFT.WEEK_MS;
    const next = (function () {
      const buckets = { 1: { total: 0, fixed: 0, flex: 0, lines: {} }, 2: { total: 0, fixed: 0, flex: 0, lines: {} }, 3: { total: 0, fixed: 0, flex: 0, lines: {} } };
      const unplaced = { total: 0, people: [] };
      for (const r of live) {
        const info = shiftInfo(r);
        const n = info.next || 0;
        const lineName = (state.lines.find(l => l.id === r.lineId) || {}).name || '';
        const person = { name: r.name || '', code: r.code || '', kind: r.kind === 'flex' ? 'flex' : 'fixed' };
        if (!n) { unplaced.total++; unplaced.people.push(Object.assign({ line: lineName }, person)); continue; }
        const b = buckets[n];
        b.total++;
        if (person.kind === 'flex') b.flex++; else b.fixed++;
        const L = b.lines[lineName] = b.lines[lineName] || { name: lineName, count: 0, fixed: 0, flex: 0, people: [] };
        L.count++;
        if (person.kind === 'flex') L.flex++; else L.fixed++;
        L.people.push(person);
      }
      const shifts = [1, 2, 3].map(n => {
        const b = buckets[n];
        const lines = Object.keys(b.lines).map(k => {
          const L = b.lines[k];
          L.people.sort((a, b2) => String(a.name).localeCompare(String(b2.name), 'ar'));
          return L;
        }).sort((a, b2) => b2.count - a.count || String(a.name).localeCompare(String(b2.name), 'ar'));
        return { shift: n, total: b.total, fixed: b.fixed, flex: b.flex, lines: lines };
      });
      return { weekStart: new Date(nextStart).toISOString().slice(0, 10), shifts: shifts, unplaced: unplaced };
    })();
    return send(res, 200, {
      week: week, days: weekDays(week), today: today, nextRoster: next,
      swap: { mode: swapState().mode, lineId: swapState().lineId || '' },
      stats: {
        total: rows.length,
        logged: rows.filter(x => x.registered).length,
        changed: rows.filter(x => x.changed).length,
        missing: rows.filter(x => !x.registered && x.status !== 'noshift').length,
        noshift: rows.filter(x => x.status === 'noshift').length,
        fixed: rows.filter(x => x.kind === 'fixed').length,
        flex: rows.filter(x => x.kind === 'flex').length
      },
      rows: rows,
      changes: logs.filter(x => x.changed).sort((a, b2) => String(b2.at).localeCompare(String(a.at))).slice(0, 300)
    });
  }
  if (p === '/api/admin/shift/week.xlsx') {
    if (!reportTokenOk(req) && !needAdmin()) return;
    const qw = u.searchParams.get('week') || '';
    const week = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(qw) ? qw : shiftWeekKey();
    const logs = shiftLogsArr().filter(x => x.week === week);
    const live = state.riders.filter(r => !r.deletedAt);
    const rows = [['الاسم', 'الكود', 'القسم', 'الخط', 'المحطة', 'الميعاد', 'نوع الوردية', 'الوردية المفروضة', 'الوردية المسجلة', 'الحالة', 'المشرف', 'رقم المشرف']];
    let logged = 0, changed = 0, noshift = 0, nfixed = 0;
    for (const r of live) {
      const line = state.lines.find(l => l.id === r.lineId) || {};
      const st = (line.stops || []).find(s => s.id === r.stopId);
      const mine = logs.filter(x => x.riderId === r.id).sort((a, b2) => a.day.localeCompare(b2.day));
      const lastRec = mine[mine.length - 1];
      const fixed = r.kind !== 'flex';
      if (fixed) nfixed++;
      const expected = shiftInfo(r).now || 0;
      const hasChange = mine.some(x => x.changed);
      const noShift = fixed && !expected;
      const status = noShift ? 'ما كتبش ورديته' : (!lastRec ? 'ما سجلش' : (hasChange ? 'غيّر' : 'سجّل'));
      if (lastRec) logged++;
      if (hasChange) changed++;
      if (noShift) noshift++;
      const sup = supFor(r.lineId, expected);
      rows.push([
        r.name || '', r.code || '', r.department || '', line.name || '',
        r.stopName || (st ? st.name : ''), r.time || '',
        fixed ? 'ثابتة (مش بتتحرك)' : 'ورادي',
        expected ? String(expected) : '—',
        lastRec ? String(lastRec.shift) : '—',
        status,
        sup ? (sup.name || '') : '—',
        sup ? (sup.phone || '') : '—'
      ]);
    }
    const title = 'شيت الورديات — الأسبوع من السبت ' + week + ' للخميس ' + weekDays(week)[5]
      + ' · سجّلوا ' + logged + ' · غيّروا ' + changed + ' · ما سجلوش ' + (live.length - logged - noshift)
      + ' · ثابت ' + nfixed + ' · ورادي ' + (live.length - nfixed);
    const buf = buildXlsx('الورديات', rows, { title: title, centerCols: [1, 6, 7, 8, 9] });
    res.writeHead(200, { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename="weekly-shifts-' + week + '.xlsx"' });
    return res.end(buf);
  }

    // ---- supervisors: they register themselves; the admin reviews ----
    if (p === '/api/public/supervisor' && req.method === 'POST') {
      const b = await readBody(req);
      const name = String(b.name || '').trim();
      const company = String(b.company || '').trim();
      const phone = supPhoneKey(b.phone);
      const lineId = String(b.lineId || '').trim();
      if (!name || name.length < 3) return send(res, 400, { error: 'الاسم مطلوب' });
      if (phone.length < 10 || phone.length > 15) return send(res, 400, { error: 'رقم الموبايل مش صحيح' });
      if (!company) return send(res, 400, { error: 'جهة العمل مطلوبة' });
      const ln = state.lines.find(l => String(l.id) === lineId);
      if (!ln) return send(res, 400, { error: 'اختار الخط اللي بتشرف عليه' });
      const list = supArr();
      const dup = list.find(s => supPhoneKey(s.phone) === phone && s.lineId === lineId);
      if (dup) {
        dup.name = name; dup.company = company; dup.updatedAt = new Date().toISOString();
        saveSoon();
        return send(res, 200, { ok: true, updated: true, pending: !supApproved(dup) });
      }
      list.push({ id: uid('SU'), name, company, phone, lineId, status: 'pending', createdAt: new Date().toISOString() });
      saveSoon();
      return send(res, 200, { ok: true, pending: true });
    }
    if (p === '/api/admin/supervisors' && req.method === 'GET') {
      if (!needAdmin()) return;
      return send(res, 200, {
        lines: state.lines.filter(l => l.active !== false).sort((a, b2) => (a.position || 0) - (b2.position || 0)).map(l => ({ id: l.id, name: l.name })),
        supervisors: supArr().map(s => Object.assign(supOut(s), { lineName: (state.lines.find(l => String(l.id) === s.lineId) || {}).name || '' }))
      });
    }
    if (p === '/api/admin/supervisors/set' && req.method === 'POST') {
      if (!needAdmin()) return;
      const b = await readBody(req);
      const s = supArr().find(x => x.id === String(b.id || ''));
      if (!s) return send(res, 404, { error: 'not found' });
      if (b.name != null) s.name = String(b.name).trim();
      if (b.company != null) s.company = String(b.company).trim();
      if (b.phone != null) s.phone = supPhoneKey(b.phone);
      if (b.lineId != null && state.lines.some(l => String(l.id) === String(b.lineId))) s.lineId = String(b.lineId);
      if (b.status === 'approved' || b.status === 'pending') {
        s.status = b.status;
        /* one supervisor per line: approving this one takes the line from anyone else on it */
        if (b.status === 'approved') {
          supArr().forEach(x => {
            if (x.id !== s.id && x.lineId === s.lineId && supApproved(x)) {
              x.status = 'pending';
              x.replacedBy = s.id;
              x.updatedAt = new Date().toISOString();
            }
          });
        }
      }
      s.updatedAt = new Date().toISOString();
      saveSoon();
      return send(res, 200, { ok: true, supervisor: supOut(s) });
    }
    if (p === '/api/admin/supervisors/delete' && req.method === 'POST') {
      if (!needAdmin()) return;
      const b = await readBody(req);
      const list = supArr();
      const i = list.findIndex(x => x.id === String(b.id || ''));
      if (i < 0) return send(res, 404, { error: 'not found' });
      list.splice(i, 1);
      saveSoon();
      return send(res, 200, { ok: true });
    }

  if (p === '/api/admin/riders/phone' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const rider = state.riders.find(r => r.id === clean(b.riderId, 40) && !r.deletedAt);
    if (!rider) return send(res, 400, { error: 'rider' });
    const phone = clean(b.phone, 24);
    if (!phone) return send(res, 400, { error: 'phone' });
    rider.phone = phone;
    logAction('تعديل رقم موظف', { lineId: rider.lineId || '', name: rider.name || '', code: rider.code || '' }, '');
    saveSoon();
    return send(res, 200, { ok: true, phone: rider.phone });
  }

  // ---- stop map: cached place lookup (OpenStreetMap Nominatim, free) + admin pin corrections.
  // Stored under its own key (state.stopGeo). Employee, line and registration data are never touched.
  if (p === '/api/admin/stopgeo' && req.method === 'GET') {
    if (!needAdmin()) return;
    return send(res, 200, { geo: state.stopGeo || {} });
  }
  if (p === '/api/admin/stopgeo/resolve' && req.method === 'POST') {
    if (!needWrite()) return;
    // map lookups are switched off: nothing is ever sent to Nominatim
    return send(res, 200, { geo: state.stopGeo || {}, disabled: true });
    const b = await readBody(req);
    if (!state.stopGeo) state.stopGeo = {};
    const hr = Math.floor(Date.now() / 3600000); if (geoHour.h !== hr) { geoHour.h = hr; geoHour.n = 0; }
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, Math.max(0, Math.min(4, 40 - geoHour.n)));
    for (const it of items) {
      const key = clean(it && it.key, 120), name = clean(it && it.name, 120);
      if (!key || !name || state.stopGeo[key]) continue;
      const wait = Math.max(0, geoLast + 1200 - Date.now());
      if (wait) await new Promise(r => setTimeout(r, wait));
      geoLast = Date.now(); geoHour.n++;
      let rec = { name, auto: true, found: false, at: new Date().toISOString() };
      try {
        const u = 'https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ q: name, format: 'json', limit: '1', countrycodes: 'eg', viewbox: '30.5,31.4,32.8,29.7', bounded: '0', 'accept-language': 'ar' });
        const r = await fetch(u, { headers: { 'User-Agent': 'elsewedy-lines-admin/1.0 (employee transport office tool)' }, signal: AbortSignal.timeout(8000) });
        if (!r.ok) { continue; } // temporary failure: do not cache, try again later
        const j = await r.json();
        if (j && j[0]) {
          const lat = parseFloat(j[0].lat), lon = parseFloat(j[0].lon);
          if (lat >= 29.7 && lat <= 31.4 && lon >= 30.5 && lon <= 32.8) rec = { name, auto: true, found: true, lat, lon, place: String(j[0].display_name || '').slice(0, 160), type: String(j[0].type || ''), at: rec.at };
        }
      } catch (e) { continue; }
      state.stopGeo[key] = rec;
    }
    saveSoon();
    return send(res, 200, { geo: state.stopGeo });
  }
  if (p === '/api/admin/stopgeo/set' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    if (!state.stopGeo) state.stopGeo = {};
    const key = clean(b.key, 120), name = clean(b.name, 120);
    if (!key) return send(res, 400, { error: 'key' });
    if (b.clear) { delete state.stopGeo[key]; saveSoon(); return send(res, 200, { ok: true, geo: state.stopGeo }); }
    const lat = parseFloat(b.lat), lon = parseFloat(b.lon);
    if (!(lat >= 22 && lat <= 32 && lon >= 24 && lon <= 37)) return send(res, 400, { error: 'coords' });
    state.stopGeo[key] = { name, auto: false, found: true, lat, lon, place: '', type: 'manual', at: new Date().toISOString() };
    saveSoon();
    return send(res, 200, { ok: true, geo: state.stopGeo });
  }

  // admin: edit the stop list employees pick from on a line
  if (p === '/api/admin/line/stops' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const line = state.lines.find(l => l.id === clean(b.lineId, 40));
    if (!line) return send(res, 404, { error: 'line' });
    if (!Array.isArray(line.officialStops)) line.officialStops = officialStopsOf(line).slice();
    const op = String(b.op || '');
    if (op === 'add') {
      const nm = cleanName(b.name);
      if (nm.length < 2) return send(res, 400, { error: 'name' });
      if (line.officialStops.some(x => normStopKey(x) === normStopKey(nm))) return send(res, 200, { ok: true, officialStops: line.officialStops });
      line.officialStops.push(nm);
      logAction('\u0625\u0636\u0627\u0641\u0629 \u0646\u0642\u0637\u0629 \u0644\u0644\u062E\u0637', { lineId: line.id, name: nm }, nm);
    } else if (op === 'remove') {
      const k = normStopKey(b.name || '');
      const before = line.officialStops.length;
      line.officialStops = line.officialStops.filter(x => normStopKey(x) !== k);
      if (line.officialStops.length === before) return send(res, 404, { error: 'nf' });
      logAction('\u062D\u0630\u0641 \u0646\u0642\u0637\u0629 \u0645\u0646 \u0627\u0644\u062E\u0637', { lineId: line.id, name: String(b.name || '') }, String(b.name || ''));
    } else if (op === 'rename') {
      const to = cleanName(b.to);
      if (to.length < 2) return send(res, 400, { error: 'name' });
      const i = line.officialStops.findIndex(x => normStopKey(x) === normStopKey(b.from || ''));
      if (i < 0) return send(res, 404, { error: 'nf' });
      line.officialStops[i] = to;
      logAction('\u062A\u0639\u062F\u064A\u0644 \u0646\u0642\u0637\u0629 \u0641\u064A \u0627\u0644\u062E\u0637', { lineId: line.id, name: to }, to);
    } else {
      return send(res, 400, { error: 'op' });
    }
    saveSoon();
    return send(res, 200, { ok: true, officialStops: line.officialStops });
  }

  // riders whose stop is not one of their line's official stops (from the stops sheet)
  if (p === '/api/admin/stops/mismatch') {
    if (!needAdmin()) return;
    const rows = [];
    state.riders.forEach(r => {
      if (r.deletedAt) return;
      const line = state.lines.find(x => x.id === r.lineId);
      if (!line) return;
      const off = officialStopsOf(line);
      if (!off.length) return;
      const stopName = String(r.stopName || '').trim();
      const key = normStopKey(stopName);
      const ok = off.some(s => normStopKey(s) === key);
      if (!ok) rows.push({ id: r.id, name: r.name, code: r.code || '', company: r.company || '', lineId: line.id, line: line.name, stop: stopName, time: r.time || '', kind: r.kind || 'fixed' });
    });
    rows.sort((a, b) => a.line.localeCompare(b.line, 'ar') || String(a.name).localeCompare(String(b.name), 'ar'));
    return send(res, 200, { count: rows.length, rows, linesWithOfficialStops: Object.keys(OFFICIAL_STOPS).length });
  }

  if (p === '/api/admin/password' && req.method === 'POST') {
    if (!needAdmin()) return;
    const b = await readBody(req);
    const next = String(b.next || '');
    if (next.length < 6 || next.length > 100) return send(res, 400, { error: 'pwlen' });
    const u = state.users.find(x => x.id === user.id);
    if (!u) return send(res, 400, { error: 'auth' });
    u.passHash = hashPw(next);
    saveSoon();
    return send(res, 200, { ok: true });
  }
  if (p === '/api/admin/users' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const uname = String(clean(b.username, 60) || '').trim();
    const pw = String(b.password || '');
    if (uname.length < 2 || uname.length > 60 || /[\u0000-\u001f]/.test(uname)) return send(res, 400, { error: 'uname' });
    if (pw.length < 4 || pw.length > 100) return send(res, 400, { error: 'pwlen' });
    if (state.users.some(x => String(x.username || '').trim().toLowerCase() === uname.toLowerCase())) return send(res, 409, { error: 'exists' });
    const role = String(b.role || 'admin').trim() === 'viewer' ? 'viewer' : 'admin';
    state.users.push({ id: uid('U'), username: uname, passHash: hashPw(pw), role, createdAt: new Date().toISOString() });
    saveSoon();
    return send(res, 200, { ok: true, username: uname, role, count: state.users.length });
  }
  if (p === '/api/admin/companies' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const add = cleanName(b.add), remove = cleanName(b.remove);
    if (add && !state.companies.includes(add)) state.companies.push(add);
    if (remove) state.companies = state.companies.filter(c => c !== remove);
    if (!state.companies.length) state.companies = DEFAULT_COMPANIES.slice();
    saveSoon();
    return send(res, 200, { ok: true, companies: state.companies });
  }

  if (p === '/api/admin/line/add' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const name = clean(b.name, 120);
    if (name.length < 2) return send(res, 400, { error: 'name' });
    if (state.lines.some(l => String(l.name).trim() === name)) return send(res, 409, { error: 'dup' });
    const stops = (Array.isArray(b.stops) ? b.stops : []).map(x => cleanName(x)).filter(x => x.length >= 2).slice(0, 60);
    const pos = state.lines.reduce((m, l) => Math.max(m, l.position || 0), -1) + 1;
    const line = { id: uid('L'), name, time: '', price: '', driver: '', driverId: '', carType: '', tripStatus: '', shared: false, active: true, position: pos, capacity: 0, stops: stops.map((sn, j) => ({ id: uid('S'), name: sn, position: j })), officialStops: stops.slice() };
    state.lines.push(line); saveSoon();
    logAction('إضافة خط', { name: '', code: '', lineId: line.id }, stops.length + ' محطة');
    return send(res, 200, { ok: true, id: line.id });
  }

  if (p === '/api/admin/line/delete' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const lid = clean(b.id, 40);
    const i = state.lines.findIndex(x => x.id === lid);
    if (i < 0) return send(res, 404, { error: 'nf' });
    if (state.riders.some(r => r.lineId === lid || r.line2Id === lid || r.line3Id === lid)) return send(res, 400, { error: 'hasriders' });
    logAction('حذف خط', { name: '', code: '', lineId: lid }, '');
    state.lines.splice(i, 1); saveSoon();
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/line/toggle' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const l = state.lines.find(x => x.id === clean(b.id, 40));
    if (!l) return send(res, 404, { error: 'nf' });
    l.active = !l.active; saveSoon();
    return send(res, 200, { ok: true, active: l.active });
  }

  if (p === '/api/admin/line/update' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const l = state.lines.find(x => x.id === clean(b.id, 40));
    if (!l) return send(res, 404, { error: 'nf' });
    if (b.name !== undefined) l.name = clean(b.name, 120) || l.name;
    if (b.time !== undefined) l.time = clean(b.time, 20);
    if (b.price !== undefined) l.price = clean(b.price, 20);
    if (b.driver !== undefined) l.driver = clean(b.driver, 120);
    if (b.driverId !== undefined) l.driverId = clean(b.driverId, 40);
    if (b.carType !== undefined) l.carType = clean(b.carType, 40);
    if (b.tripStatus !== undefined) l.tripStatus = clean(b.tripStatus, 40);
    if (b.shared !== undefined) l.shared = !!b.shared;
    if (b.capacity !== undefined) { const c = parseInt(String(b.capacity).replace(/[^0-9]/g, ''), 10); l.capacity = (Number.isFinite(c) && c > 0 && c <= 500) ? c : 0; }
    saveSoon();
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/rider/delete' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const r = state.riders.find(x => x.id === clean(b.id, 40));
    if (!r || r.deletedAt) return send(res, 404, { error: 'nf' });
    r.deletedAt = new Date().toISOString(); saveSoon();
    logAction('حذف', r, '');
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/rider/restore' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const r = state.riders.find(x => x.id === clean(b.id, 40));
    if (!r || !r.deletedAt) return send(res, 404, { error: 'nf' });
    delete r.deletedAt; saveSoon();
    logAction('استرجاع', r, '');
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/rider/purge' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const i = state.riders.findIndex(x => x.id === clean(b.id, 40));
    if (i < 0 || !state.riders[i].deletedAt) return send(res, 404, { error: 'nf' });
    logAction('حذف نهائي', state.riders[i], '');
    state.riders.splice(i, 1); saveSoon();
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/trash') {
    if (!needAdmin()) return;
    const items = state.riders.filter(r => r.deletedAt).map(r => ({
      id: r.id, name: r.name, code: r.code || '', company: r.company || '', department: r.department || '',
      stop: r.stopName || '', time: r.time || '', kind: r.kind || 'fixed',
      line: (state.lines.find(l => l.id === r.lineId) || {}).name || '', deletedAt: r.deletedAt
    })).sort((a, b) => String(b.deletedAt).localeCompare(String(a.deletedAt)));
    return send(res, 200, { items });
  }

  if (p === '/api/admin/log') {
    if (!needAdmin()) return;
    const items = (state.log || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 200);
    return send(res, 200, { items });
  }

  if (p === '/api/admin/requests') {
    if (!needAdmin()) return;
    const items = (state.requests || []).filter(q => q.status === 'pending')
      .sort((a, b) => String(b.at).localeCompare(String(a.at)));
    return send(res, 200, { items });
  }

  if (p === '/api/admin/request/accept' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const q = (state.requests || []).find(x => x.id === clean(b.id, 40) && x.status === 'pending');
    if (!q) return send(res, 404, { error: 'nf' });
    const r = state.riders.find(x => x.id === q.riderId);
    if (!r || r.deletedAt) return send(res, 404, { error: 'nf' });
    const line = state.lines.find(l => l.id === q.toLineId);
    if (!line) return send(res, 400, { error: 'line' });
    const oldLine = (state.lines.find(l => l.id === r.lineId) || {}).name || '';
    const oldStop = r.stopName || '';
    const moved = r.lineId !== line.id;
    r.lineId = line.id;
    r.stopName = q.toStop;
    const st = line.stops.find(x => normStopKey(x.name) === normStopKey(q.toStop));
    r.stopId = st ? st.id : '';
    q.status = 'approved'; q.decidedAt = new Date().toISOString(); q.decidedBy = (user && user.username) || '';
    logAction('تعديل خط (الموظف)', r,
      (moved ? 'الخط: «' + oldLine + '» ← «' + (line.name || '') + '» • ' : '') + 'المحطة: «' + oldStop + '» ← «' + q.toStop + '» • بموافقة المسؤول');
    saveSoon();
    return send(res, 200, { ok: true, line: line.name || '', stop: q.toStop });
  }

  if (p === '/api/admin/request/reject' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const q = (state.requests || []).find(x => x.id === clean(b.id, 40) && x.status === 'pending');
    if (!q) return send(res, 404, { error: 'nf' });
    q.status = 'rejected'; q.decidedAt = new Date().toISOString(); q.decidedBy = (user && user.username) || '';
    const r = state.riders.find(x => x.id === q.riderId) || {};
    logAction('رفض طلب تعديل (المسؤول)', r,
      'الخط: «' + (q.fromLine || '') + '» ← «' + (q.toLine || '') + '» • المحطة: «' + (q.fromStop || '') + '» ← «' + (q.toStop || '') + '»');
    saveSoon();
    return send(res, 200, { ok: true });
  }

  if (p === '/api/admin/log.csv') {
    if (!needAdmin()) return;
    const items = (state.log || []).slice().sort((a, b) => String(b.at).localeCompare(String(a.at)));
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const rows = [['الوقت', 'العملية', 'الاسم', 'الكود', 'الخط', 'التفاصيل'].map(q).join(',')];
    for (const e of items) rows.push([e.at, e.action, e.riderName, e.code, e.line, e.details].map(q).join(','));
    res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="log.csv"' });
    return res.end('\ufeff' + rows.join('\r\n'));
  }

  if (p === '/api/admin/rider/unlock' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const r = state.riders.find(x => x.id === clean(b.id, 40));
    if (!r) return send(res, 404, { error: 'nf' });
    r.selfLocked = false;
    r.selfUnlockedAt = new Date().toISOString();
    logAction('\u0641\u062a\u062d \u062a\u0639\u062f\u064a\u0644 \u0627\u0644\u0646\u0642\u0637\u0629 \u0644\u0644\u0645\u0648\u0638\u0641', r, '');
    saveSoon();
    return send(res, 200, { ok: true });
  }
  if (p === '/api/admin/rider/update' && req.method === 'POST') {
    if (!needWrite()) return;
    const b = await readBody(req);
    const r = state.riders.find(x => x.id === clean(b.id, 40));
    if (!r) return send(res, 404, { error: 'nf' });
    const before = { name: r.name, code: r.code, company: r.company, department: r.department, stopName: r.stopName, time: r.time, kind: r.kind, stop2: r.stop2, time2: r.time2, stop3: r.stop3, time3: r.time3, lineId: r.lineId };
    const line = state.lines.find(l => l.id === r.lineId);
    if (b.name !== undefined) r.name = clean(b.name, 120) || r.name;
    if (b.code !== undefined) r.code = clean(b.code, 40) || r.code;
    if (b.company !== undefined) r.company = cleanName(b.company);
    if (b.department !== undefined) r.department = cleanName(b.department);
    if (b.stopName !== undefined) { const s = cleanName(b.stopName); if (s.length >= 2) { r.stopName = s; r.stopId = ''; } }
    if (b.time !== undefined) { const tv = cleanTimeText(b.time); if (tv) r.time = tv; }
    if (b.kind !== undefined) r.kind = b.kind === 'flex' ? 'flex' : 'fixed';
    if (b.stop2 !== undefined) r.stop2 = cleanName(b.stop2);
    if (b.time2 !== undefined) { const tv2 = cleanTimeText(b.time2); if (tv2) r.time2 = tv2; }
    if (b.stop3 !== undefined) r.stop3 = cleanName(b.stop3);
    if (b.time3 !== undefined) { const tv3 = cleanTimeText(b.time3); if (tv3) r.time3 = tv3; }
    if (b.stopId !== undefined && line && line.stops.some(s => s.id === b.stopId)) r.stopId = b.stopId;
    if (b.lineId !== undefined) {
      const nl = state.lines.find(l => l.id === clean(b.lineId, 40));
      if (nl && nl.id !== r.lineId) { r.lineId = nl.id; const hasName = b.stopName !== undefined && cleanName(b.stopName).length >= 2; if (!hasName) { r.stopId = ((nl.stops.find(s => s.id === b.stopId) || nl.stops[0]) || {}).id || ''; r.stopName = ''; } else { r.stopId = ''; } }
    }
    const labels = { name: 'الاسم', code: 'الكود', company: 'الشركة', department: 'القسم', stopName: 'المحطة', time: 'الميعاد', kind: 'الحالة', stop2: 'محطة الوردية التانية', time2: 'ميعاد الوردية التانية', stop3: 'محطة الوردية التالتة', time3: 'ميعاد الوردية التالتة', lineId: 'الخط' };
    const changes = [];
    for (const k of Object.keys(labels)) {
      const fmt = (k2, v) => k2 === 'lineId' ? ((state.lines.find(l2 => l2.id === v) || {}).name || '') : k2 === 'kind' ? (v === 'flex' ? 'متغير' : 'ثابت') : String(v == null ? '' : v);
      const ov = fmt(k, before[k]), nv = fmt(k, r[k]);
      if (ov !== nv) changes.push(labels[k] + ': «' + ov + '» ← «' + nv + '»');
    }
    if (changes.length) logAction('تعديل', r, changes.join(' • '));
    saveSoon();
    return send(res, 200, { ok: true });
  }

  // print-ready A4 sheet for one line (admin only): riders sorted by boarding time, fixed before flex at equal times
  if (p === '/api/admin/line/sheet') {
    if (!needAdmin()) return;
    const l = state.lines.find(x => x.id === clean(u.searchParams.get('id') || '', 40));
    if (!l) return send(res, 404, { error: 'nf' });
    const escH = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const lineName = x => (state.lines.find(y => y.id === x) || {}).name || '';
    const riders = state.riders.filter(r => !r.deletedAt && r.lineId === l.id).slice()
      .sort((a, b) => timeSortKey(a.time).localeCompare(timeSortKey(b.time)) || (a.kind === b.kind ? 0 : a.kind === 'flex' ? 1 : -1) || String(a.createdAt).localeCompare(String(b.createdAt)));
    const rowsHtml = riders.map((r, i) => {
      const st = l.stops.find(s => s.id === r.stopId);
      const shifts = r.kind === 'flex'
        ? `<div class="sh">الوردية التانية: ${escH(lineName(r.line2Id))} • ${escH(r.stop2 || '')} • ${escH((r.time2 || ''))}</div><div class="sh">الوردية التالتة: ${escH(lineName(r.line3Id))} • ${escH(r.stop3 || '')} • ${escH((r.time3 || ''))}</div>`
        : '';
      return `<tr><td>${i + 1}</td><td class="nm">${escH(r.name)}${shifts}</td><td>${escH(r.code) || '—'}</td><td>${escH(r.company || '')}</td><td>${escH(r.department || '')}</td><td>${escH(r.stopName || (st ? st.name : ''))}</td><td>${escH((r.time || ''))}</td><td>${r.kind === 'flex' ? 'متغير' : 'ثابت'}</td></tr>`;
    }).join('');
    const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>كشف خط ${escH(l.name)}</title><style>*{box-sizing:border-box;margin:0}body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#111;padding:24px;max-width:800px;margin:0 auto}.head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:6px}h1{font-size:20px}.mut{color:#555;font-size:12.5px;margin-bottom:14px}table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:13px}col.c-m{width:5%}col.c-name{width:27%}col.c-code{width:11%}col.c-comp{width:12%}col.c-dept{width:13%}col.c-stop{width:17%}col.c-time{width:8%}col.c-kind{width:7%}th,td{border:1px solid #999;padding:7px 8px;text-align:right;vertical-align:top;overflow-wrap:break-word}th{background:#eee;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact}td.nm{font-weight:700}tr{break-inside:avoid;page-break-inside:avoid}thead{display:table-header-group}.sh{font-weight:400;font-size:11.5px;color:#333;margin-top:3px}.btn-print{padding:8px 18px;border:0;border-radius:8px;background:#1b2a4a;color:#fff;font-weight:700;cursor:pointer;font-size:14px}@page{size:A4;margin:12mm}@media print{.btn-print{display:none}body{padding:0;max-width:none}}</style></head><body><div class="head"><h1>كشف ركوب خط: ${escH(l.name)}</h1><button class="btn-print" onclick="window.print()">طباعة</button></div><div class="mut">${riders.length} موظف • مرتب بميعاد الركوب • خطوط سير العربيات — السويدي إيجيتك</div><table><colgroup><col class="c-m"><col class="c-name"><col class="c-code"><col class="c-comp"><col class="c-dept"><col class="c-stop"><col class="c-time"><col class="c-kind"></colgroup><thead><tr><th>م</th><th>الاسم</th><th>الكود</th><th>الشركة</th><th>القسم</th><th>محطة الركوب</th><th>الميعاد</th><th>الحالة</th></tr></thead><tbody>${rowsHtml}</tbody></table></body></html>`;
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(html);
  }

  if (p === '/api/admin/export.xlsx') {
    if (!reportTokenOk(req) && !needAdmin()) return;
    const dstr = new Date(Date.now() + 2 * 3600e3).toISOString().slice(0, 10);
    const lineId = u.searchParams.get('line') || '';
    const flat = u.searchParams.get('flat') === '1';
    const lines = lineId ? state.lines.filter(l => l.id === lineId) : state.lines.slice().sort((a, b) => a.position - b.position);
    const head = ['الخط', 'محطة الركوب بالتحديد', 'ميعاد الركوب', 'الاسم', 'الشركة', 'الكود', 'القسم', 'الحاله', 'خط الوردية التانية', 'محطة الوردية التانية', 'ميعاد الوردية التانية', 'خط الوردية التالتة', 'محطة الوردية التالتة', 'ميعاد الوردية التالتة'];
    const riderCells = (l, r) => {
      const st = l.stops.find(s => s.id === r.stopId);
      const l2n = (state.lines.find(x => x.id === r.line2Id) || {}).name || '';
      const l3n = (state.lines.find(x => x.id === r.line3Id) || {}).name || '';
      return [r.stopName || (st ? st.name : ''), r.time || '', r.name, r.company || '', r.code || '', r.department || '', r.kind === 'flex' ? 'متغير' : 'ثابت', l2n, r.stop2 || '', r.time2 || '', l3n, r.stop3 || '', r.time3 || ''];
    };
    let buf;
    if (lineId || flat) {
      // single flat sheet (per-line button, or ?flat=1 used by the daily backup)
      const rows = [head];
      for (const l of lines) {
        const riders = state.riders.filter(r => !r.deletedAt && r.lineId === l.id);
        if (!riders.length) { rows.push([l.name, '', '', '', '', '', '', '', '', '', '', '', '', '', '']); continue; }
        for (const r of riders) rows.push([l.name, ...riderCells(l, r)]);
      }
      const tName = lineId && lines[0] ? lines[0].name : 'كل الخطوط';
      buf = buildXlsx(tName, rows, { title: tName + ' — تاريخ التصدير: ' + dstr, centerCols: [2, 5, 7, 10, 13] });
    } else {
      // one workbook: summary sheet + one sheet per line, riders sorted by boarding time
      const byTime = l => state.riders.filter(r => !r.deletedAt && r.lineId === l.id).slice().sort((x, y) => timeSortKey(x.time).localeCompare(timeSortKey(y.time)) || String(x.createdAt).localeCompare(String(y.createdAt)));
      const summary = [['الخط', 'عدد الموظفين', 'الميعاد', 'عدد المحطات', 'المحطات']];
      let total = 0;
      for (const l of lines) { const n = state.riders.filter(r => !r.deletedAt && r.lineId === l.id).length; total += n; summary.push([l.name, n, String(l.time || '').slice(0, 5), l.stops.length, (l.officialStops || []).join('، ')]); }
      summary.push(['الإجمالي', total, '', '', '']);
      const sheets = [{ name: 'كل الخطوط', rows: summary, opts: { title: 'كل الخطوط — تاريخ التصدير: ' + dstr, centerCols: [1, 2, 3], wrapCols: [4] } }];
      const used = new Set();
      for (const l of lines) {
        let nm = (l.name || 'خط').replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31) || 'خط';
        const base = nm; let k = 2;
        while (used.has(nm)) nm = (base.slice(0, 27) + ' ' + k++).slice(0, 31);
        used.add(nm);
        const rows = [head.slice(1)];
        for (const r of byTime(l)) rows.push(riderCells(l, r));
        sheets.push({ name: nm, rows, opts: { title: nm + ' — تاريخ التصدير: ' + dstr, centerCols: [1, 4, 6, 9, 12] } });
      }
      buf = buildXlsxMulti(sheets);
    }
    res.writeHead(200, { 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': `attachment; filename="elsewedy-lines-${dstr}.xlsx"` });
    return res.end(buf);
  }

  // PWA icons: PNGs are embedded as base64 in icons-data.js (repo holds text only)
  if (p === '/icon-192.png' || p === '/icon-512.png' || p === '/icon-maskable.png' || p === '/og-image.jpg') {
    const icons = require('./icons-data.js');
    const b64 = icons[p];
    if (b64) {
      const ct = p.endsWith('.jpg') ? 'image/jpeg' : 'image/png';
      res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'no-cache' });
      return res.end(Buffer.from(b64, 'base64'));
    }
  }

  // Android APK: served from base64 text parts in apk-parts/ (repo holds text only)
  if (p === '/app.apk') {
    try {
      const dir = path.join(__dirname, 'apk-parts-v2');
      const b64 = fs.readdirSync(dir).filter(f => f.endsWith('.txt')).sort().map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
      res.writeHead(200, {
        'Content-Type': 'application/vnd.android.package-archive',
        'Content-Disposition': 'attachment; filename="elsewedy-lines.apk"',
        'Cache-Control': 'no-cache'
      });
      return res.end(Buffer.from(b64, 'base64'));
    } catch (e) { return send(res, 404, { error: 'apk-missing' }); }
  }

  // Digital Asset Links: lets the Android TWA open full-screen without the URL bar
  if (p === '/.well-known/assetlinks.json') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' });
    return res.end(JSON.stringify([{
      relation: ['delegate_permission/common.handle_all_urls'],
      target: {
        namespace: 'android_app',
        package_name: 'com.elsewedy.lines',
        sha256_cert_fingerprints: ['38:D2:AC:09:00:A2:E8:D9:F6:D2:2E:4E:DD:B1:41:F4:76:A6:E9:67:53:09:A0:CC:FA:8B:F2:50:3A:98:E9:B8', '93:20:18:2A:1D:AC:C4:6C:B5:2A:98:C4:7E:46:6D:48:5E:04:A1:DE:D0:C9:52:59:09:FD:7C:7B:2E:11:62:B0', 'F3:7E:AC:9C:0A:AD:8D:A2:DD:4A:37:8F:8C:20:AF:EE:53:06:E2:1C:BE:5F:B8:86:79:26:ED:63:7A:9B:AE:91']
      }
    }]));
  }

  if (p === '/api/version') return send(res, 200, { build: BUILD });

  // static
  let fp = p === '/' ? '/index.html' : (p === '/log' ? '/line-log.html' : p);
  const file = path.join(PUBLIC_DIR, path.normalize(fp).replace(/^(\.\.[/\\])+/, ''));
  if (file.startsWith(PUBLIC_DIR) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    const st = fs.statSync(file);
    const ext = path.extname(file);
    const ct = MIME[ext] || 'application/octet-stream';
    const isAsset = fp.indexOf('/assets/') === 0;
    // HTML and other entry documents: never stored, never 304 — a deploy always reaches the client.
    const TEXTISH = ['.html', '.htm', '.js', '.json', '.webmanifest', '.txt', '.xml', '.svg', '.css'];
    if (!isAsset) {
      const noStore = {
        'Content-Type': ct,
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        'Pragma': 'no-cache',
        'Expires': '0'
      };
      if (TEXTISH.indexOf(ext) >= 0) {
        let body = fs.readFileSync(file, 'utf8');
        if (body.indexOf('__BUILD__') >= 0) body = body.split('__BUILD__').join(BUILD);
        res.writeHead(200, noStore);
        return res.end(body);
      }
      res.writeHead(200, noStore);
      return fs.createReadStream(file).pipe(res);
    }
    const etag = '"' + st.size.toString(16) + '-' + Math.floor(st.mtimeMs).toString(16) + '"';
    const hdrs = {
      'Content-Type': ct,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'ETag': etag
    };
    if (req.headers['if-none-match'] === etag) { res.writeHead(304, hdrs); return res.end(); }
    res.writeHead(200, hdrs);
    return fs.createReadStream(file).pipe(res);
  }
  send(res, 404, { error: 'nf' });
}

/* ---------------- boot ---------------- */
(async () => {
  try { await initPg(); } catch (e) { console.error('PG init failed, falling back to file:', e.message); pgPool = null; }
  state = await loadState();
  if (!state || !Array.isArray(state.lines)) { state = seedState(); await saveNow(); console.log('seeded', state.lines.length, 'lines'); }
  if (!Array.isArray(state.companies) || !state.companies.length) { state.companies = DEFAULT_COMPANIES.slice(); saveSoon(); }
  if (!Array.isArray(state.log)) { state.log = []; saveSoon(); }
  // one-time seed of each line's stop list from the stops sheet.
  // Additive only: lines that already have officialStops are left alone, and no existing
  // stop, rider or any other field is touched.
  (function seedOfficialStops(){
    let changed = false;
    state.lines.forEach(l => {
      if (Array.isArray(l.officialStops)) return;
      const seed = OFFICIAL_STOPS[l.id];
      if (!seed || !Array.isArray(seed.stops) || !seed.stops.length) return;
      l.officialStops = seed.stops.slice();
      changed = true;
    });
    if (changed) { saveSoon(); console.log('seeded official stops for', state.lines.filter(l => Array.isArray(l.officialStops)).length, 'lines'); }
  })();
  ensureAdmin();
  http.createServer((req, res) => handle(req, res).catch(e => { console.error(e); try { send(res, 500, { error: 'srv' }); } catch (_) {} }))
    .listen(PORT, () => console.log('listening on', PORT, pgPool ? '(postgres)' : '(file)'));
})();
