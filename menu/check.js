// 취미 메뉴판 점검: node menu/check.js [화면 저장할 폴더]
// WAY·NO에 추천을 더한 뒤 돌린다. 모든 추천을 네 가지 폭에서 띄워, 임베드 높이를 넘거나 옆으로 넘치거나 칸이 빈 것을 찾는다.
// 가짜 열쇠와 가짜 자료만 쓴다. 문제가 있으면 「BAD」를 찍고 1로 끝난다. 폴더를 주면 폭 343·935에서 칸마다 마지막 추천(새로 더한 것)을 찍어 둔다.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { createHmac } = require('crypto');
const KEY = Buffer.from([...Array(32).keys()]), SHOTS = process.argv[2];
const u64 = b => b.toString('base64url');
function seal(data) {
  const pt = Buffer.from(JSON.stringify(data)), n = Buffer.alloc(16, '0'), ct = Buffer.alloc(pt.length);
  for (let i = 0; i < pt.length; i += 32) {
    const c = Buffer.alloc(4); c.writeUInt32BE(i / 32);
    const ks = createHmac('sha256', KEY).update(Buffer.concat([n, c])).digest();
    for (let j = i; j < Math.min(i + 32, pt.length); j++) ct[j] = pt[j] ^ ks[j - i];
  }
  const tag = createHmac('sha256', KEY).update(Buffer.concat([Buffer.from('tag'), n, ct])).digest().subarray(0, 16);
  return JSON.stringify({ v: 1, n: u64(n), c: u64(ct), t: u64(tag) });
}
const FILES = {
  '/menu/': fs.readFileSync(path.join(__dirname, 'index.html')),
  '/menu/menu.enc': seal({ draw: [], relay: [], r: 'TEST' }),
  '/shelf/books.enc': seal({ books: [{ title: '제목이 조금 긴 소설', status: '읽는 중', cat: '소설', start: '2026-12-20' }] }),
  '/archive/media.enc': seal({ items: [] }),
};
const OWN = { draw: [{ id: 'a', t: '창밖 풍경 그리기' }, { id: 'b', t: '고양이 색칠하기' }], relay: [{ id: 'c', t: '하던 이야기 이어 쓰기' }], walk: [], sleep: [] };
// 그 칸이 추천으로 나오는 때 (릴레이와 그림은 하루씩 번갈아)
const WHEN = [['morning', 'walk', '28T09:00'], ['day', 'walk', '28T12:20'], ['sleep', 'sleep', '28T13:20'], ['relay', 'relay', '28T17:00'], ['draw', 'draw', '28T17:00'], ['novel', 'novel', '28T20:30']];

(async () => {
  let bad = 0; const fail = (...a) => { bad++; console.log('BAD', ...a); };
  const server = http.createServer((q, r) => { const f = FILES[q.url.split('?')[0]]; r.statusCode = f ? 200 : 404; r.end(f); });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch();
  await Promise.all([[935, 'light'], [760, 'light'], [343, 'light'], [390, 'dark']].map(async ([width, colorScheme], first) => {
    const cx = await browser.newContext({ viewport: { width, height: 232 }, colorScheme, deviceScaleFactor: 2 });
    await cx.route('https://script.google.com/**', r => r.fulfill({ json: { ok: true, data: OWN }, headers: { 'access-control-allow-origin': '*' } }));
    const p = await cx.newPage(); p.on('pageerror', e => fail(width, e.message));
    const at = async t => { await p.clock.setSystemTime(new Date(`2026-12-${t}+01:00`)); await p.evaluate(() => { mine = 0; nx = {}; no = null; tick(); }); };
    await p.clock.install({ time: new Date('2026-12-28T09:00+01:00') });
    await p.goto(`http://127.0.0.1:${server.address().port}/menu/#k=${u64(KEY)}`);
    await p.waitForFunction(() => synced && got.novel);
    const look = async what => {
      const o = await p.evaluate(() => ({ h: document.querySelector('#w').offsetHeight, wide: document.documentElement.scrollWidth - innerWidth, text: document.querySelector('.a1').innerText.replace(/\n+/g, ' | ') }));
      if (o.h > (width > 640 ? 216 : 231) || o.wide > 0 || /undefined|NaN|null/.test(o.text)) fail(`폭 ${width}`, what, `높이 ${o.h}`, o.text);
      return o.text;
    };
    if (!first) {   // 글 점검은 한 번만
      const sets = await p.evaluate(() => Object.entries({ ...WAY, NO: NO.map(x => ({ l: x[1], ...x[2] })) }).map(([k, L]) => [k, L.map(x => ({ ...x, l: typeof x.l === 'function' ? x.l('T', '를') : x.l }))]));
      for (const [k, L] of sets) {
        console.log(k, L.length + '가지');
        for (const x of L) {
          if (!/^10\.\d{4,9}\/\S+$/.test(x.doi || '')) fail(k, 'DOI가 이상함', x.l);
          if (!/(19|20)\d\d$/.test(x.by || '')) fail(k, '대상·연도가 없음', x.l);
          if ((x.s.match(/class="mk"/g) || []).length !== 1) fail(k, '형광펜은 한 곳만', x.l);
          if (L.filter(y => y.doi === x.doi).length > 1) fail(k, '같은 논문이 두 번', x.l);
        }
      }
    }
    for (const [set, k, t] of WHEN) {
      await at(t);
      const n = await p.evaluate(s => WAY[s].length, set), seen = new Set();
      if (await p.evaluate(() => A[0]) !== k) await p.click(`.tb [data-a^="${k},"]`);
      if (await p.evaluate(() => A[1] >= 0 && !D[A[0]])) await p.click('[data-nx]');   // 적어 둔 것이 먼저 나온 날
      for (let i = 0; i < n; i++) {
        seen.add(await look(set));
        if (SHOTS && (width === 343 || width === 935) && await p.evaluate(s => way(A[0], A[0] === R.k) === WAY[s].at(-1), set)) await p.screenshot({ path: path.join(SHOTS, `${set}-${width}.png`) });
        await p.click('[data-nx]');
      }
      if (seen.size !== n) fail(`폭 ${width}`, set, `${n}가지 가운데 ${seen.size}가지만 나옴`);
    }
    await at('28T23:00');
    for (let i = 0, n = await p.evaluate(() => NO.length); i < n; i++) { await p.evaluate(j => { no = j; draw(); }, i); await look('NO'); }
    await cx.close();
  }));
  await browser.close(); server.close();
  console.log(bad ? `문제 ${bad}개` : '모두 통과'); process.exit(bad ? 1 : 0);
})();
