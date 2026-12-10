/* 학원 VOC 주간 보고 · 공통 기능 (수정하기 · 표 편집 · 상단 주차 메뉴)
   보고서 HTML 맨 아래에 <script src="/edit.js"></script> 한 줄만 있으면 동작합니다.
   GitHub Action이 업로드된 파일에 이 줄을 자동으로 넣습니다. */
(function(){
  if(window.__vocEdit)return;window.__vocEdit=1;
  function boot(){
    // 1) 스타일
    if(!document.getElementById('voc-edit-css')){
      var s=document.createElement('style');s.id='voc-edit-css';s.textContent="  /* ===== 온라인 수정 기능 ===== */\n  .ed-bar{position:fixed;right:18px;bottom:18px;z-index:50;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:flex-end;max-width:calc(100% - 36px)}\n  .ed-bar button,.ed-bar input{font:inherit;font-size:13px;border-radius:99px;min-height:40px}\n  .ed-bar button{appearance:none;font-weight:700;padding:9px 15px;cursor:pointer;border:1px solid var(--line);background:#fff;color:var(--ink);box-shadow:0 4px 14px rgba(20,30,60,.12)}\n  .ed-bar button.main{background:var(--ink);color:#fff;border-color:var(--ink)}\n  .ed-bar button.save{background:var(--red);color:#fff;border-color:var(--red)}\n  .ed-bar button:disabled{opacity:.45;cursor:default}\n  .ed-bar input{border:1px solid var(--line);padding:8px 14px;width:150px;background:#fff}\n  .ed-bar button:focus-visible,.ed-bar input:focus-visible{outline:2px solid var(--blue);outline-offset:2px}\n  .ed-bar .st{font-size:12px;color:var(--sub);background:#fff;border:1px solid var(--line);border-radius:99px;padding:6px 11px}\n  .ed-bar .st.err{color:var(--red);border-color:var(--red)}\n  .ed-bar .grp{display:none;gap:6px;flex-wrap:wrap;align-items:center}\n  body.editing .ed-bar .g-edit{display:flex}\n  body.editing [data-eid]{outline:1px dashed #b9c2d3;outline-offset:2px;border-radius:3px;cursor:text}\n  body.editing [data-eid]:hover{outline-color:var(--blue);background:rgba(47,95,208,.04)}\n  body.editing [data-eid]:focus{outline:2px solid var(--blue);background:#fff}\n  body.editing [data-eid].dirty{box-shadow:inset 3px 0 0 var(--red)}\n  .ed-guide{display:none;position:sticky;top:58px;z-index:40;background:#fff4dd;border:1px solid #f0d9a6;color:#6b4e00;font-size:12.5px;padding:8px 14px;border-radius:8px;margin-bottom:12px}\n  body.editing .ed-guide{display:block}\n  .ed-last{font-size:12px;color:var(--sub);margin-top:4px}\n\n  /* 표 편집: 행 이동·삭제, 표 삭제, 빈 칸 자동 숨김 */\n  body:not(.editing) .ed-del, body:not(.editing) .ed-empty, body:not(.editing) .ed-gone{display:none!important}\n  body.editing tr.ed-del td{opacity:.35;text-decoration:line-through}\n  body.editing table.ed-del{opacity:.35;outline:2px dashed var(--red);outline-offset:3px}\n  body.editing tr.ed-empty td{background:repeating-linear-gradient(45deg,transparent 0 6px,rgba(224,58,46,.06) 6px 12px)}\n  body.editing tr.ed-cur td{background:rgba(47,95,208,.06)}\n  .ed-rowbar{position:absolute;z-index:60;display:none;gap:4px;background:#fff;border:1px solid #d5dbe6;border-radius:10px;padding:4px;box-shadow:0 4px 14px rgba(20,30,60,.16)}\n  body.editing .ed-rowbar.on{display:flex}\n  .ed-rowbar button{appearance:none;font:inherit;font-size:12px;font-weight:700;min-width:30px;height:30px;padding:0 9px;border:1px solid #e3e6ec;border-radius:7px;background:#fff;color:#1c2230;cursor:pointer;white-space:nowrap}\n  .ed-rowbar button:hover{border-color:#1c2230}\n  .ed-rowbar button.warn{color:#e03a2e}\n  .ed-rowbar button:disabled{opacity:.35;cursor:default}\n  @media print{.ed-rowbar{display:none!important}}\n  @media print{.ed-bar,.ed-guide{display:none!important}[data-eid]{outline:none!important;box-shadow:none!important}}\n\n  /* 상단 주차 메뉴 */\n  .wkbar{position:sticky;top:0;z-index:45;background:rgba(255,255,255,.96);backdrop-filter:blur(6px);border-bottom:1px solid #e3e6ec}\n  .wkbar-in{max-width:1040px;margin:0 auto;padding:8px 20px;display:flex;align-items:center;gap:10px}\n  .wkbar-t{font-size:12.5px;font-weight:700;color:#5b6577;white-space:nowrap}\n  .wkbar-list{flex:1;display:flex;gap:6px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:thin;padding:2px 0 4px}\n  .wkbar-list::-webkit-scrollbar{height:5px}.wkbar-list::-webkit-scrollbar-thumb{background:#c9cfdb;border-radius:9px}\n  .wkbar .wk{flex:none;scroll-snap-align:start;display:flex;align-items:center;gap:7px;padding:6px 12px;border:1px solid #e3e6ec;border-radius:99px;background:#fff;color:#1c2230;text-decoration:none;font-size:13px;white-space:nowrap}\n  .wkbar .wk span{font-size:11.5px;color:#5b6577}\n  .wkbar .wk i{font-style:normal;font-size:11px;font-weight:700;color:#fff;background:#e03a2e;border-radius:99px;padding:0 7px}\n  .wkbar .wk:hover{border-color:#1c2230}\n  .wkbar .wk.on{background:#1c2230;border-color:#1c2230;color:#fff}.wkbar .wk.on span{color:#c9cfdb}\n  .wkbar .wk:focus-visible,.wkbar-new:focus-visible{outline:2px solid #2f5fd0;outline-offset:2px}\n  .wkbar-new{flex:none;font-size:12.5px;font-weight:700;color:#e03a2e;text-decoration:none;white-space:nowrap}\n  @media(max-width:600px){.wkbar .wk span{display:none}.wkbar-in{padding:8px 12px}}\n  @media print{.wkbar{display:none}}\n";document.head.appendChild(s);
    }
    // 2) 상단 주차 메뉴
    if(!document.getElementById('wkbar')){
      var w=document.createElement('div');w.className='wkbar';w.id='wkbar';document.body.prepend(w);
      var ws=document.createElement('script');ws.src='/weeks.js';document.body.appendChild(ws);
    }
    // 3) 수정 기능 (보고서에 이미 들어 있으면 건너뜀)
    if(document.getElementById('edBar'))return;
    if(!document.documentElement.dataset.rev){
      var m=location.pathname.match(/(\d{4})-(\d{2})-(\d{2})/);
      document.documentElement.dataset.rev='voc-'+(m?m[1]+m[2]+m[3]:'r0');
    }
    var holder=document.createElement('div');holder.innerHTML="<div class=\"ed-bar\" id=\"edBar\" aria-label=\"수정 도구\">\n  <span class=\"st\" id=\"edState\" hidden></span>\n  <div class=\"grp g-edit\">\n    <button type=\"button\" id=\"edReset\">원본으로 되돌리기</button>\n    <button type=\"button\" class=\"save\" id=\"edSave\" disabled>저장 (모두에게 반영)</button>\n  </div>\n  <button type=\"button\" class=\"main\" id=\"edToggle\" aria-pressed=\"false\">수정하기</button>\n</div>";document.body.appendChild(holder.firstElementChild);
    run();
  }
  function run(){
{
  const API='/api/edits';
  const SEL=['header h1','header .meta','.summary h3','.summary li','body > .wrap > h2','.card > h3','.card .note','.card .so','.card li','.card td:not(.c)','footer'];
  const SKIP='.kpi, .bar-row, .stack, .ed-bar, .ed-guide';
  const REV=document.documentElement.dataset.rev||'r0';
  const $=id=>document.getElementById(id);
  const bar=$('edBar'),st=$('edState'),tg=$('edToggle'),sv=$('edSave'),rs=$('edReset');
  const ALLOW=['B','STRONG','BR','SPAN','I'];
  function clean(html){
    const t=document.createElement('template');t.innerHTML=html;
    (function walk(n){[...n.childNodes].forEach(c=>{
      if(c.nodeType===1){
        if(!ALLOW.includes(c.tagName)){c.replaceWith(document.createTextNode(c.textContent));return}
        [...c.attributes].forEach(a=>{if(a.name!=='class'&&!(a.name==='style'&&a.value==='color:var(--sub)'))c.removeAttribute(a.name)});
        walk(c);
      }else if(c.nodeType!==3)c.remove();
    })})(t.content);
    return t.innerHTML;
  }
  const els=[];
  document.querySelectorAll(SEL.join(',')).forEach(el=>{
    if(el.closest(SKIP)||el.querySelector('.bar-row, .stack'))return;
    if(els.some(p=>p.contains(el)))return;
    els.push(el);
  });
  els.forEach((el,i)=>{el.dataset.eid='e'+i;el.dataset.orig=el.innerHTML;el.dataset.base=el.innerHTML});

  // ---- 표 편집 (행 위·아래 이동, 행 삭제, 표 삭제) ----
  const tables=[...document.querySelectorAll('.wrap table')].filter(t=>!t.closest(SKIP));
  const dataRows=t=>[...t.rows].filter(r=>!r.querySelector('th'));
  tables.forEach((t,ti)=>{t.dataset.tid=ti;dataRows(t).forEach((r,ri)=>r.dataset.ri=ri)});
  const layOf=ti=>{const t=tables[ti],rs=dataRows(t);return JSON.stringify({o:rs.map(r=>+r.dataset.ri),d:rs.filter(r=>r.classList.contains('ed-del')).map(r=>+r.dataset.ri),x:t.classList.contains('ed-del')?1:0})};
  function applyLay(ti,s){
    let L;try{L=JSON.parse(s)}catch(e){return}
    const t=tables[ti];if(!t)return;const rs=dataRows(t);if(!rs.length&&!L.x)return;
    const by={};rs.forEach(r=>by[r.dataset.ri]=r);
    if(rs.length){const par=rs[0].parentNode;(L.o||[]).forEach(i=>{if(by[i])par.appendChild(by[i])})}
    rs.forEach(r=>r.classList.toggle('ed-del',(L.d||[]).includes(+r.dataset.ri)));
    t.classList.toggle('ed-del',!!L.x);
  }
  const layOrig=tables.map((t,ti)=>layOf(ti)),layBase=layOrig.slice();
  function markEmpty(){
    tables.forEach(t=>{
      dataRows(t).forEach(r=>r.classList.toggle('ed-empty',[...r.cells].every(c=>!c.textContent.trim())));
      const left=dataRows(t).filter(r=>!r.classList.contains('ed-del')&&!r.classList.contains('ed-empty'));
      t.classList.toggle('ed-gone',dataRows(t).length>0&&!left.length);
    });
    els.forEach(el=>{if(el.tagName!=='TD')el.classList.toggle('ed-empty',!el.textContent.trim())});
  }
  const rb=document.createElement('div');rb.className='ed-rowbar';
  rb.innerHTML='<button type="button" data-a="up" title="위로 이동">↑</button><button type="button" data-a="down" title="아래로 이동">↓</button><button type="button" data-a="del" class="warn">행 삭제</button><button type="button" data-a="tdel" class="warn">표 삭제</button>';
  document.body.appendChild(rb);
  let curRow=null;
  function placeBar(r){
    if(curRow)curRow.classList.remove('ed-cur');curRow=r;r.classList.add('ed-cur');rb.classList.add('on');
    const t=r.closest('table'),rs=dataRows(t),i=rs.indexOf(r);
    rb.querySelector('[data-a=up]').disabled=i<=0;rb.querySelector('[data-a=down]').disabled=i>=rs.length-1;
    rb.querySelector('[data-a=del]').textContent=r.classList.contains('ed-del')?'행 복원':'행 삭제';
    rb.querySelector('[data-a=tdel]').textContent=t.classList.contains('ed-del')?'표 복원':'표 삭제';
    const b=r.getBoundingClientRect(),w=rb.offsetWidth||230;
    let left=b.right+8,top=b.top+b.height/2-19;
    if(left+w>innerWidth-8){left=b.left-w-8;if(left<8){left=b.right-w;top=b.top-42}}
    rb.style.left=(scrollX+Math.max(8,left))+'px';rb.style.top=(scrollY+top)+'px';
  }
  function hideBar(){rb.classList.remove('on');if(curRow)curRow.classList.remove('ed-cur');curRow=null}
  const editing=()=>document.body.classList.contains('editing');
  document.addEventListener('mouseover',e=>{if(!editing())return;const r=e.target.closest('tr[data-ri]');if(r&&r!==curRow)placeBar(r)});
  document.addEventListener('focusin',e=>{if(!editing())return;const r=e.target.closest('tr[data-ri]');if(r)placeBar(r)});
  window.addEventListener('scroll',()=>{if(curRow&&editing())placeBar(curRow)},{passive:true});
  rb.addEventListener('mousedown',e=>e.preventDefault());
  rb.addEventListener('click',e=>{
    const a=e.target.closest('button')?.dataset.a;if(!a||!curRow)return;
    const r=curRow,t=r.closest('table'),rs=dataRows(t),i=rs.indexOf(r);
    if(a==='up'&&i>0)rs[i-1].before(r);
    if(a==='down'&&i<rs.length-1)rs[i+1].after(r);
    if(a==='del')r.classList.toggle('ed-del');
    if(a==='tdel')t.classList.toggle('ed-del');
    refresh();placeBar(r);
  });
  const guide=document.createElement('div');guide.className='ed-guide';
  guide.textContent='수정 모드입니다. 점선 상자 안의 글을 눌러 고친 뒤 "저장"을 누르면 이 링크를 보는 모든 사람에게 바로 반영됩니다. (Ctrl+S로도 저장) 표의 행에 마우스를 올리면 위·아래 이동, 행 삭제, 표 삭제 버튼이 나옵니다. 내용을 모두 지운 칸·행은 저장 후 화면에서 사라집니다.';
  document.querySelector('.wrap').prepend(guide);
  const last=document.createElement('div');last.className='ed-last';
  document.querySelector('header').appendChild(last);
  function say(t,err){st.hidden=!t;st.textContent=t||'';st.classList.toggle('err',!!err)}
  function showMeta(m){if(m&&m.at){const d=new Date(m.at),p=n=>String(n).padStart(2,'0');last.textContent='마지막 수정 '+(d.getMonth()+1)+'/'+d.getDate()+' '+p(d.getHours())+':'+p(d.getMinutes())+(m.by?' · '+m.by:'')}}
  let online=true,why='';
  async function load(){
    if(location.protocol==='file:'){online=false;why='PC에서 파일을 바로 열었습니다. GitHub에 올린 뒤 Vercel 링크로 열면 수정할 수 있습니다';return}
    try{
      const r=await fetch(API+'?rev='+encodeURIComponent(REV),{cache:'no-store'});
      if(r.status===404){online=false;why='api 폴더(api/edits.js)가 GitHub에 올라가지 않았습니다';return}
      if(r.status===503){online=false;why='Vercel에 저장소(Upstash Redis)가 아직 연결되지 않았습니다';return}
      if(!r.ok){online=false;why='저장 서버에 연결할 수 없습니다';return}
      const j=await r.json();
      Object.entries(j.edits||{}).forEach(([id,html])=>{if(/^L\d+$/.test(id)){const ti=+id.slice(1);applyLay(ti,html);if(tables[ti])layBase[ti]=layOf(ti);return}const el=document.querySelector('[data-eid="'+id+'"]');if(el){el.innerHTML=clean(html);el.dataset.base=el.innerHTML}});
      markEmpty();
      showMeta(j.meta);
    }catch(e){online=false;why='저장 서버에 연결할 수 없습니다'}
  }
  markEmpty();
  load();
  const dirty=()=>els.filter(el=>el.innerHTML!==el.dataset.base);
  const dirtyT=()=>tables.map((t,ti)=>ti).filter(ti=>layOf(ti)!==layBase[ti]);
  function refresh(){const d=dirty().length+dirtyT().length;els.forEach(el=>el.classList.toggle('dirty',el.innerHTML!==el.dataset.base));markEmpty();sv.disabled=!d;say(d?'저장 안 한 수정 '+d+'곳':'수정 중')}
  function setEdit(on){
    document.body.classList.toggle('editing',on);bar.classList.remove('ask');
    tg.textContent=on?'수정 끝내기':'수정하기';tg.setAttribute('aria-pressed',on);
    els.forEach(el=>{if(on){el.contentEditable='true';el.spellcheck=false}else el.removeAttribute('contenteditable')});
    if(on)refresh();else{say('');hideBar();markEmpty()}
  }
  tg.addEventListener('click',()=>{
    if(document.body.classList.contains('editing')){
      if((dirty().length||dirtyT().length)&&tg.dataset.ask!=='1'){tg.dataset.ask='1';say('저장 안 한 수정이 있습니다. 한 번 더 누르면 버리고 끝냅니다',true);setTimeout(()=>delete tg.dataset.ask,3000);return}
      delete tg.dataset.ask;dirty().forEach(el=>el.innerHTML=el.dataset.base);dirtyT().forEach(ti=>applyLay(ti,layBase[ti]));setEdit(false);return;
    }
    if(!online){say(why||'저장 서버에 연결할 수 없습니다',true);return}
    setEdit(true);
  });
  async function save(){
    const d=dirty(),dt=dirtyT();if(!d.length&&!dt.length)return;
    const changes={};d.forEach(el=>{const v=clean(el.innerHTML);changes[el.dataset.eid]=(v===el.dataset.orig)?null:v});
    dt.forEach(ti=>{const v=layOf(ti);changes['L'+ti]=(v===layOrig[ti])?null:v});
    sv.disabled=true;say('저장 중…');
    try{
      const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rev:REV,changes})});
      if(!r.ok)throw new Error('저장하지 못했습니다. 잠시 뒤 다시 눌러 주세요');
      const j=await r.json();
      d.forEach(el=>{el.innerHTML=clean(el.innerHTML);el.dataset.base=el.innerHTML});dt.forEach(ti=>layBase[ti]=layOf(ti));
      showMeta(j.meta);refresh();say('저장됨 · 모두에게 반영되었습니다');
    }catch(e){sv.disabled=false;say(e.message,true)}
  }
  sv.addEventListener('click',save);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'&&document.body.classList.contains('editing')){e.preventDefault();save()}});
  rs.addEventListener('click',async()=>{
    if(rs.dataset.ask!=='1'){rs.dataset.ask='1';rs.textContent='한 번 더 누르면 원본으로';setTimeout(()=>{delete rs.dataset.ask;rs.textContent='원본으로 되돌리기'},3000);return}
    delete rs.dataset.ask;rs.textContent='원본으로 되돌리기';say('되돌리는 중…');
    try{const r=await fetch(API+'?rev='+encodeURIComponent(REV),{method:'DELETE'});if(!r.ok)throw 0;
      say('원본으로 되돌렸습니다 · 모두에게 반영');setTimeout(()=>location.reload(),600);}
    catch(e){say('되돌리지 못했습니다',true)}
  });
  els.forEach(el=>{
    el.addEventListener('input',refresh);
    el.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,(e.clipboardData||window.clipboardData).getData('text/plain'))});
    el.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&el.tagName!=='TD'){e.preventDefault();el.blur()}});
  });
  window.addEventListener('beforeunload',e=>{if(document.body.classList.contains('editing')&&(dirty().length||dirtyT().length)){e.preventDefault();e.returnValue=''}});
}

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
