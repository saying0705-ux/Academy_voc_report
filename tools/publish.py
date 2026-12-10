# incoming 폴더에 올라온 보고서 HTML을 주차 폴더로 옮기고, 수정 기능·주차 메뉴를 붙입니다.
import re, os, glob, datetime, json
KST = datetime.timezone(datetime.timedelta(hours=9))
files = sorted(glob.glob('incoming/*.html') + glob.glob('incoming/*.htm'))
if not files:
    print('올라온 파일 없음'); raise SystemExit
for f in files:
    html = open(f, encoding='utf-8').read()
    m = re.search(r'(20\d{2})[-_.]?(\d{2})[-_.]?(\d{2})', os.path.basename(f))
    d = datetime.date(int(m[1]), int(m[2]), int(m[3])) if m else datetime.datetime.now(KST).date()
    ymd, folder = d.strftime('%Y%m%d'), f'reports/{d:%Y-%m-%d}'
    # 주차별 저장 칸 이름 (같은 주에 다시 올리면 같은 이름 → 수정 내용 유지)
    rev = f'voc-{ymd}'
    if re.search(r'<html[^>]*data-rev=', html):
        html = re.sub(r'(<html[^>]*data-rev=")[^"]*(")', r'\g<1>' + rev + r'\2', html, count=1)
    else:
        html = re.sub(r'<html', f'<html data-rev="{rev}"', html, count=1)
    if '/edit.js' not in html:
        html = re.sub(r'</body>', '<script src="/edit.js"></script>\n</body>', html, count=1, flags=re.I)
    os.makedirs(folder, exist_ok=True)
    open(f'{folder}/index.html', 'w', encoding='utf-8').write(html)
    os.remove(f)
    # 주차 목록(weeks.js) 갱신
    r = re.search(r'분석 기간\s*(\d{4})\.(\d{1,2})\.(\d{1,2})\s*~\s*(?:(\d{4})\.)?(\d{1,2})\.(\d{1,2})', html)
    rng = f'{int(r[2])}.{int(r[3])} ~ {int(r[5])}.{int(r[6])} 방문분' if r else ''
    line = f"  {{ path: '/{folder}/', label: '{d.month}.{d.day} 보고', range: '{rng}' }},"
    wj = open('weeks.js', encoding='utf-8').read()
    wj = re.sub(r"\n  \{ path: '/" + re.escape(folder) + r"/'.*?\},", '', wj)
    entries = re.findall(r"\n  (\{ path: '/reports/[^']+/'.*?\},)", wj)
    entries.append(line.strip())
    entries.sort(key=lambda e: re.search(r"/reports/([^/]+)/", e)[1], reverse=True)
    wj = re.sub(r"(window\.VOC_WEEKS = \[)[\s\S]*?(\n\];)", lambda mm: mm[1] + ''.join('\n  ' + e for e in entries) + mm[2], wj, count=1)
    open('weeks.js', 'w', encoding='utf-8').write(wj)
    print('게시:', folder, rng)
