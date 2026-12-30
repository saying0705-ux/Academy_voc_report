// 학원 VOC 주간 현황 · 주차 목록 (맨 위가 최신)
// 새 주차를 추가할 때는 이 파일 맨 위에 한 줄만 추가하면
// 첫 화면(최신 보고서로 바로 이동)과 모든 보고서의 상단 주차 메뉴가 함께 바뀝니다.
window.VOC_WEEKS = [
  { path: '/reports/2026-12-31/', label: '12.31 보고', range: '12.24 ~ 12.30 방문분' },
  { path: '/reports/2026-12-24/', label: '12.24 보고', range: '12.17 ~ 12.23 방문분' },
  { path: '/reports/2026-12-17/', label: '12.17 보고', range: '12.10 ~ 12.16 방문분' },
  { path: '/reports/2026-12-10/', label: '12.10 보고', range: '12.3 ~ 12.9 방문분' },
  { path: '/reports/2026-12-03/', label: '12.3 보고',  range: '11.26 ~ 12.2 방문분' },
];

// ---- 상단 주차 메뉴 (보고서 화면 맨 위, 가로 스크롤) ----
(function () {
  if (!document.getElementById('wkbar')) return;
  const W = window.VOC_WEEKS || [];
  const here = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  const bar = document.getElementById('wkbar');
  bar.innerHTML =
    '<div class="wkbar-in">' +
    '<span class="wkbar-t">주차 선택</span>' +
    '<div class="wkbar-list" role="list">' +
    W.map((w, i) => {
      const on = w.path === here;
      return '<a role="listitem" class="wk' + (on ? ' on' : '') + '" href="' + w.path + '"' + (on ? ' aria-current="page"' : '') +
        ' title="' + w.range + '"><b>' + w.label + '</b><span>' + w.range + '</span>' +
        (i === 0 ? '<i>최신</i>' : '') + '</a>';
    }).join('') +
    '</div></div>';
  const cur = bar.querySelector('.wk.on');
  if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
  if (W.length && W[0].path !== here) {
    const n = document.createElement('a');
    n.className = 'wkbar-new'; n.href = W[0].path; n.textContent = '최신 보고서 보기 →';
    bar.querySelector('.wkbar-in').appendChild(n);
  }
})();
