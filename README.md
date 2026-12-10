# 학원 VOC 주간 현황 (주차별 보관)

## 폴더 구성
- index.html : 첫 화면 = 주차 목록 (맨 위가 최신)
- reports/2026-12-10/index.html : 12.10 보고 (12.3~12.9 방문분)
- reports/2026-12-03/index.html : 12.3 보고 (11.26~12.2 방문분)
- api/edits.js : 수정 내용 저장 기능 (모든 주차가 같이 씀)
- vercel.json : 검색 노출 차단 · 항상 최신 화면

## 주소
- 목록 : https://academyvocreport.vercel.app/
- 이번 주 : https://academyvocreport.vercel.app/reports/2026-12-10/
- 지난 주 : https://academyvocreport.vercel.app/reports/2026-12-03/

## 매주 새 보고서 추가 (3단계)
1. reports 안에 새 날짜 폴더(예: 2026-12-17)를 만들고 새 보고서를 index.html 이름으로 넣는다
2. 새 index.html 첫 줄 data-rev 값을 새 날짜로 바꾼다 (예: voc-20261217) — 이 값이 주차별 수정 내용 저장 칸 이름
3. 맨 바깥 index.html 목록 맨 위에 한 줄 추가하고, 지난 줄의 "이번 주" 표시를 지운다

## 주의
- data-rev 값은 한 번 정하면 바꾸지 않는다 (바꾸면 그 주에 저장한 수정 내용이 안 보임)
- 폴더 이름을 바꾸면 주소가 바뀐다
