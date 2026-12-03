# 학원 VOC 주간 현황 — 온라인 수정 페이지

화면에서 바로 고치고 "저장"을 누르면, 이 링크를 보는 모든 사람에게 반영됩니다.

## 파일 구성
- index.html : 보고서 화면 (수정 기능 포함)
- api/edits.js : 수정 내용 저장 서버 기능 (Vercel이 자동 실행)
- vercel.json : 검색엔진 노출 차단 설정

## 처음 한 번만 하는 설정 (Vercel)
1. GitHub 저장소에 이 폴더 구성 그대로 올리기 (api 폴더 포함)
2. Vercel > Add New > Project > 해당 저장소 Import > Deploy
3. 프로젝트 > Storage > Upstash for Redis (Marketplace) > 무료 플랜으로 만들고 이 프로젝트에 Connect
   - KV_REST_API_URL, KV_REST_API_TOKEN 환경변수가 자동으로 생깁니다
4. Deployments > 최신 배포 > Redeploy (저장소 연결 반영)

## 사용 방법
- 오른쪽 아래 "수정하기" → 점선 상자 안의 글 수정 (비밀번호 없음, 링크가 있으면 누구나 수정) → "저장 (모두에게 반영)" (Ctrl+S 가능)
- "원본으로 되돌리기"를 두 번 누르면 저장된 수정이 모두 지워지고 원본으로 돌아갑니다
- 숫자 카드, 막대그래프, 수치 칸은 수정 대상이 아닙니다

## 다음 주 보고서로 바꿀 때
- 새 index.html의 <html ... data-rev="voc-20261203"> 값을 새 날짜로 바꿔서 올리면,
  지난주 수정 내용이 새 보고서에 섞이지 않습니다
