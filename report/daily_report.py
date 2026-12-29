#!/usr/bin/env python3
"""Daily lines report -> A4 RTL Arabic PDF.
Usage: daily_report.py <admin_lines.json> <out.pdf> [YYYY-MM-DD]
Input JSON: {"lines":[{"name","time","active","capacity","riders"}...]}
"""
import json, datetime, html, subprocess, sys, os, tempfile

if len(sys.argv) < 3:
    sys.exit('usage: daily_report.py <admin_lines.json> <out.pdf> [YYYY-MM-DD]')
data = json.load(open(sys.argv[1], encoding='utf-8'))
out = os.path.abspath(sys.argv[2])
lines = data['lines'] if isinstance(data, dict) else data
if len(sys.argv) > 3:
    today = datetime.date.fromisoformat(sys.argv[3])
else:
    today = (datetime.datetime.utcnow() + datetime.timedelta(hours=2)).date()  # Africa/Cairo (EET/EEST approx)

AR_DAYS = ['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد']
AR_MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
date_ar = '%s %d %s %d' % (AR_DAYS[today.weekday()], today.day, AR_MON[today.month-1], today.year)
date_num = today.strftime('%Y-%m-%d')

active = sum(1 for l in lines if l.get('active'))
riders = sum(int(l.get('riders') or 0) for l in lines)
n_lines = len(lines)

def hm(t):
    t = (t or '').strip()
    return t[:5] if len(t) >= 5 else (t or '—')

rows = []
for i, l in enumerate(lines, 1):
    cap = int(l.get('capacity') or 0)
    cap_txt = str(cap) if cap else '—'
    status = 'نشط' if l.get('active') else 'موقوف'
    rows.append(
        '<tr><td class="idx">%d</td><td class="nm">%s</td><td class="tm">%s</td>'
        '<td class="rd">%d</td><td class="cp">%s</td><td class="st%s">%s</td></tr>'
        % (i, html.escape(str(l.get('name',''))), hm(l.get('time')), int(l.get('riders') or 0), cap_txt,
           ' off' if not l.get('active') else '', status))

CSS = """
@page { size: A4; margin: 11mm 11mm 12mm 11mm; }
* { box-sizing: border-box; }
body { font-family: 'Noto Sans Arabic', 'Noto Naskh Arabic', sans-serif; color: #14181F; background: #fff; margin: 0; direction: rtl; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.hdr { background: #14181F; color: #fff; border-radius: 14px; padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; }
.hdr .t { font-size: 17pt; font-weight: 800; letter-spacing: -.2px; }
.hdr .d { font-size: 9.5pt; color: #AEB6C6; margin-top: 3px; }
.brand { text-align: left; }
.brand .b { font-size: 10.5pt; font-weight: 800; letter-spacing: 3.4px; color: #fff; }
.brand .sw { height: 3px; width: 92px; margin: 6px 0 0 auto; border-radius: 3px; background: linear-gradient(90deg, #C8102E, #7d0a1c); }
.rule { height: 3px; background: linear-gradient(90deg, #C8102E, #4a0812 70%, transparent); border-radius: 3px; margin: 10px 0 12px; }
.stats { display: flex; gap: 9px; margin-bottom: 12px; }
.stat { flex: 1; border: 1px solid #E3E6EC; border-radius: 12px; padding: 9px 12px; background: #F6F7F9; }
.stat b { display: block; font-size: 17pt; font-weight: 800; line-height: 1.15; }
.stat span { font-size: 9pt; color: #6B7484; }
.stat.red b { color: #C8102E; }
table { width: 100%; border-collapse: collapse; }
thead th { background: #14181F; color: #fff; font-size: 9pt; font-weight: 700; padding: 7px 9px; text-align: right; }
thead th.c, tbody td.c { text-align: center; }
tbody td { padding: 3.3px 9px; border-bottom: 1px solid #E9ECF1; font-size: 8.9pt; line-height: 1.45; }
tbody tr:nth-child(even) { background: #F6F7F9; }
tbody tr { page-break-inside: avoid; }
td.idx { color: #8A93A6; width: 26px; text-align: center; }
td.nm { font-weight: 700; }
td.tm { color: #3C4553; white-space: nowrap; font-variant-numeric: tabular-nums; }
td.rd { font-weight: 800; color: #C8102E; text-align: center; width: 56px; }
td.cp { color: #6B7484; text-align: center; width: 52px; }
td.st { color: #2f7d5a; font-weight: 700; text-align: center; width: 62px; font-size: 9pt; }
td.st.off { color: #8A93A6; }
.tot { margin-top: 8px; background: #14181F; color: #fff; border-radius: 10px; padding: 9px 12px; display: flex; justify-content: space-between; font-weight: 800; font-size: 10pt; page-break-inside: avoid; }
.foot { margin-top: 9px; font-size: 8.2pt; color: #8A93A6; display: flex; justify-content: space-between; }
"""

HTML = """<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>%(css)s</style></head><body>
<div class="hdr">
  <div><div class="t">تقرير خطوط السير اليومي</div><div class="d">%(date_ar)s &nbsp;·&nbsp; %(date_num)s &nbsp;·&nbsp; السويدي إيجيتك — النقل الداخلي</div></div>
  <div class="brand"><div class="b">ELSEWEDY ELECTRIC</div><div class="sw"></div></div>
</div>
<div class="rule"></div>
<div class="stats">
  <div class="stat"><b>%(active)d</b><span>خط نشط</span></div>
  <div class="stat red"><b>%(riders)d</b><span>موظف مسجل</span></div>
  <div class="stat"><b>%(n)d</b><span>إجمالي الخطوط</span></div>
</div>
<table>
<thead><tr><th class="c">#</th><th>الخط</th><th class="c">القيام</th><th class="c">المسجلين</th><th class="c">السعة</th><th class="c">الحالة</th></tr></thead>
<tbody>%(rows)s</tbody>
</table>
<div class="tot"><span>الإجمالي — %(n)d خط</span><span>%(riders)d موظف مسجل</span></div>
<div class="foot"><span>تم إنشاء التقرير آليًا من لوحة تحكم خطوط السير — elsewedy-lines-live.onrender.com</span><span>%(date_num)s</span></div>
</body></html>""" % {'css': CSS, 'date_ar': date_ar, 'date_num': date_num, 'active': active,
                    'riders': riders, 'n': n_lines, 'rows': '\n'.join(rows)}


tmp = tempfile.mkdtemp()
hp = os.path.join(tmp, 'report.html')
open(hp, 'w', encoding='utf-8').write(HTML)
chrome = os.environ.get('CHROME_BIN') or 'google-chrome'
subprocess.run([chrome, '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer',
                '--virtual-time-budget=4000', '--print-to-pdf=' + out, 'file://' + hp],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print('pdf %s lines=%d riders=%d active=%d' % (out, n_lines, riders, active))
