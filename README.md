# 학원 VOC 주간 현황

## 매주 할 일 (1단계)
본부장님이 주신 보고서 HTML 파일을 GitHub의 incoming 폴더에 올린다.
→ 1~2분 뒤 자동 게시 (주차 폴더 생성, 수정 기능·주차 메뉴 추가, 주차 목록 갱신)
→ https://academyvocreport.vercel.app 에 최신 주가 바로 뜸

- 파일 이름에 날짜 8자리가 있으면 그 날짜 주차로 게시 (예: 학원VOC_주간현황_20261217.html)
- 날짜가 없으면 올린 날짜로 게시
- 같은 주에 다시 올리면 그 주 보고서를 바꿔 씀

## 구성
- incoming/ : 업로드 폴더 (README.md는 지우지 말 것)
- reports/날짜/index.html : 주차별 보고서
- edit.js : 수정하기·표 편집·주차 메뉴 공통 기능
- weeks.js : 주차 목록 (자동 갱신)
- api/edits.js : 수정 내용 저장
- tools/publish.py, .github/workflows/publish.yml : 자동 게시
