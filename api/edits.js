// 학원 VOC 보고서 온라인 수정 저장 API (Vercel 서버 함수, 추가 설치 없음)
// 필요한 환경변수
//  - KV_REST_API_URL / KV_REST_API_TOKEN  (Vercel Storage > Upstash Redis 연결 시 자동 생성)
//    또는 UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
// 저장소 연결 정보 찾기: 연결할 때 붙는 접두어(예: STORAGE_, KV_)가 달라도 자동으로 찾습니다
function pick(ends) {
  const env = process.env;
  for (const e of ends) if (env[e]) return env[e];
  const k = Object.keys(env).find(n => ends.some(e => n.endsWith(e)) && env[n]);
  return k ? env[k] : '';
}
const URL_ = pick(['KV_REST_API_URL', 'UPSTASH_REDIS_REST_URL', 'REDIS_REST_API_URL', 'REDIS_REST_URL']).replace(/\/$/, '');
const TOKEN = pick(['KV_REST_API_TOKEN', 'UPSTASH_REDIS_REST_TOKEN', 'REDIS_REST_API_TOKEN', 'REDIS_REST_TOKEN']);

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('storage ' + r.status);
  return r.json();
}

// 저장 가능한 서식만 남김: 굵게(b, strong), 줄바꿈(br), 강조 표시(span/b class)
function clean(html) {
  let s = String(html == null ? '' : html).slice(0, 20000);
  s = s.replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, '');
  s = s.replace(/<\/?([a-zA-Z0-9]+)([^>]*)>/g, (m, tag, attrs) => {
    const t = tag.toLowerCase();
    if (!['b', 'strong', 'br', 'span', 'i'].includes(t)) return '';
    if (m.startsWith('</')) return t === 'br' ? '' : '</' + t + '>';
    const c = /class\s*=\s*"([a-zA-Z0-9_\- ]{1,60})"/.exec(attrs);
    const style = /style\s*=\s*"(color:var\(--sub\))"/.exec(attrs);
    return '<' + t + (c ? ' class="' + c[1] + '"' : '') + (style ? ' style="' + style[1] + '"' : '') + '>';
  });
  return s;
}

// 표 배치(행 순서·삭제·표 삭제) 값 검사: {"o":[행번호...],"d":[삭제 행번호...],"x":0|1}
function layout(v) {
  try {
    const L = JSON.parse(String(v).slice(0, 5000));
    const nums = a => (Array.isArray(a) ? a : []).filter(n => Number.isInteger(n) && n >= 0 && n < 1000).slice(0, 500);
    return JSON.stringify({ o: nums(L.o), d: nums(L.d), x: L.x ? 1 : 0 });
  } catch (e) { return ''; }
}

function key(rev) {
  return 'voc-report:' + String(rev || 'r0').replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 40);
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) {
    // 진단용: 값은 숨기고 저장소 관련 환경변수 '이름'만 보여 줍니다
    const names = Object.keys(process.env).filter(n => /KV|REDIS|UPSTASH/i.test(n));
    return res.status(503).json({ error: 'storage_not_configured', found_env_names: names });
  }
  try {
    if (req.method === 'GET') {
      const k = key(req.query.rev);
      const [all] = await redis([['HGETALL', k]]);
      const arr = all.result || [];
      const edits = {};
      let meta = null;
      for (let i = 0; i < arr.length; i += 2) {
        if (arr[i] === '_meta') { try { meta = JSON.parse(arr[i + 1]); } catch (e) {} }
        else edits[arr[i]] = arr[i + 1];
      }
      return res.status(200).json({ edits, meta });
    }

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const k = key(body.rev || req.query.rev);

    if (req.method === 'POST' && body.check) return res.status(200).json({ ok: true });

    if (req.method === 'POST') {
      const changes = body.changes || {};
      const ids = Object.keys(changes).filter(id => /^(e\d{1,4}|L\d{1,3})$/.test(id)).slice(0, 300);
      const cmds = [];
      const set = [];
      const del = [];
      for (const id of ids) {
        if (changes[id] === null) del.push(id);
        else if (id[0] === 'L') { const v = layout(changes[id]); if (v) set.push(id, v); }
        else set.push(id, clean(changes[id]));
      }
      if (set.length) cmds.push(['HSET', k, ...set]);
      if (del.length) cmds.push(['HDEL', k, ...del]);
      const meta = { at: new Date().toISOString(), by: String(body.by || '').slice(0, 20) };
      cmds.push(['HSET', k, '_meta', JSON.stringify(meta)]);
      await redis(cmds);
      return res.status(200).json({ ok: true, saved: ids.length, meta });
    }

    if (req.method === 'DELETE') {
      await redis([['DEL', k]]);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: 'method_not_allowed' });
  } catch (e) {
    return res.status(500).json({ error: 'server_error' });
  }
};
