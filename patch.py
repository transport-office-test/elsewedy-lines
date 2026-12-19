import sys

p = 'public/assets/app.js'
s = open(p, encoding='utf-8').read()

old = "  let html = '';\n  if (STAT_MODE === 'lines') {"
new = """  let html = '';
  if (STAT_MODE === 'linelist') {
    const nq2 = normQ(q);
    const ls = ADMIN_DATA.lines.filter(l => !isCarLine(l) && (!nq2 || normQ(l.name).includes(nq2)));
    html = ls.map((l, i) => {
      const badge = l.active ? `<span class="badge on">${t('active')}</span>` : `<span class="badge off">${t('suspended')}</span>`;
      return `<div class="mrow ll-row" data-li="${i}"><div class="t1">${esc(l.name)} ${badge}</div>` +
        `<div class="t2">${l.time ? esc(String(l.time).slice(0, 5)) + ' \\u2022 ' : ''}${l.stops.length} ${t('mStopsCount')} \\u2022 ${l.riders.length} ${t('mRidersCount')}</div></div>`;
    }).join('');
    list.innerHTML = html || `<div class="mut" style="text-align:center;padding:18px">${t('noMatch')}</div>`;
    list.querySelectorAll('.ll-row').forEach(row => {
      row.style.cursor = 'pointer';
      row.onclick = () => openStatModal('line', ls[+row.dataset.li]);
    });
    return;
  }
  if (STAT_MODE === 'lines') {"""
assert old in s, "js anchor 1 missing"
s = s.replace(old, new, 1)

old2 = """function openStatModal(mode, line){
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
}"""
new2 = """function openStatModal(mode, line){
  const fromList = mode === 'line' && STAT_MODE === 'linelist';
  STAT_MODE = mode; STAT_LINE = line || null;
  $('statTitle').textContent = mode === 'line' && STAT_LINE ? STAT_LINE.name : mode === 'linelist' ? '\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062e\u0637\u0648\u0637' : t(mode === 'lines' ? 'sLines' : mode === 'today' ? 'sToday' : 'sRiders');
  const bk = $('statBack'); if (bk) bk.classList.toggle('hidden', !fromList);
  $('statSearch').value = '';
  renderStatList();
  $('statModal').classList.remove('hidden');
  if (mode === 'linelist') setTimeout(() => { try { $('statSearch').focus(); } catch (e) {} }, 80);
}"""
assert old2 in s, "js anchor 2 missing"
s = s.replace(old2, new2, 1)

old3 = "  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });"
new3 = "  home.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { if (b.dataset.cat === 'all') { openStatModal('linelist'); return; } CAT = b.dataset.cat; renderAdmin(); window.scrollTo(0, 0); });"
assert old3 in s, "js anchor 3 missing"
s = s.replace(old3, new3, 1)

open(p, 'w', encoding='utf-8').write(s)
print("js ok")

p2 = 'public/index.html'
h = open(p2, encoding='utf-8').read()
old4 = """      <div class="modal-head">
        <h2 id="statTitle"></h2>
        <button class="icon-btn" id="statClose" data-i18n="mClose">\u2715</button>
      </div>"""
new4 = """      <div class="modal-head">
        <button class="icon-btn hidden" id="statBack" type="button" aria-label="\u0631\u062c\u0648\u0639">&#8249;</button>
        <h2 id="statTitle"></h2>
        <button class="icon-btn" id="statClose" data-i18n="mClose">\u2715</button>
      </div>"""
assert old4 in h, "html anchor missing"
h = h.replace(old4, new4, 1)
open(p2, 'w', encoding='utf-8').write(h)
print("html ok")
