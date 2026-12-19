(() => {
const LX = window.__LX || { mb: {}, cv: {}, wish: [] };
const css = `
.tg { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; border-radius: 6px; overflow: hidden; box-shadow: 0 0 0 1px var(--line); }
.tg .cl { position: relative; aspect-ratio: 1 / 1; padding: 16px; min-width: 0; overflow: hidden; background: color-mix(in srgb, var(--k, #fff) var(--ka, 45%), var(--bg)); }
.tg .cl.w2 { grid-column: span 2; aspect-ratio: 2 / 1; }
.tg .cl.w4 { grid-column: span 4; aspect-ratio: auto; }
.tg .hd { font-size: 11px; color: var(--muted); letter-spacing: .02em; }
/* 표지 칸 */
.tg .cv { display: grid; place-items: center; }
.tg .cv .pt { width: 42%; box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 8px 18px rgba(0,0,0,.22); border-radius: 2px 3px 3px 2px; margin-top: -10%; }
.tg .lbl { position: absolute; right: 12px; bottom: 12px; max-width: 62%; background: #fffdf8; color: #37352f; border-radius: 2px; padding: 6px 9px 7px; box-shadow: 0 2px 6px rgba(0,0,0,.16); font-size: 11px; line-height: 1.35; }
.tg .lbl b { display: block; font-family: "Noto Serif KR", serif; font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tg .lbl .s { color: #b8912a; letter-spacing: .05em; }
/* 글 칸 */
.tg .tx { display: flex; flex-direction: column; justify-content: space-between; }
.tg .tx .num { font-family: "Noto Serif KR", serif; font-size: 30px; font-weight: 600; line-height: 1.1; }
.tg .tx .num small { font-size: 13px; font-weight: 400; margin-left: 3px; }
.tg .tx p { margin: 0; font-size: 12px; line-height: 1.6; color: var(--muted); }
.tg .paper { display: flex; align-items: center; justify-content: center; }
.tg .paper .card { background: #fffdf8; color: #37352f; width: 100%; padding: 16px 16px 12px; border-radius: 2px; box-shadow: 0 2px 8px rgba(0,0,0,.12); position: relative; }
.tg .paper .card::before { content: '❝'; display: block; font-family: "Noto Serif KR", serif; font-size: 18px; color: #c9c2b4; line-height: 1; margin-bottom: 4px; }
.tg .paper .t { font-family: "Noto Serif KR", serif; font-size: 13px; line-height: 1.7; word-break: keep-all; display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
.tg .paper .t .mk { background-size: 100% 46%; }
.tg .paper .src { font-size: 10.5px; color: #8b867c; margin-top: 8px; }
/* 달 칸 */
.tg .mo { display: grid; grid-template-columns: repeat(12, 1fr); gap: 6px; margin-top: 18px; }
.tg .mo .m { text-align: center; font-size: 10px; color: var(--muted); }
.tg .mo .m .pt { width: 100%; aspect-ratio: 2 / 3; margin-bottom: 4px; box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 3px 7px rgba(0,0,0,.18); }
.tg .mo .m .e { aspect-ratio: 2 / 3; border-radius: 2px; border: 1px dashed color-mix(in srgb, var(--faint) 60%, transparent); margin-bottom: 4px; }
.tg .mo .m b { color: var(--text); font-weight: 600; }
/* 영역 칸 */
.tg .ar { margin-top: 12px; display: grid; gap: 9px; }
.tg .ar div { font-size: 11.5px; display: flex; justify-content: space-between; }
.tg .ar i { display: block; height: 5px; border-radius: 3px; background: color-mix(in srgb, var(--c-book) 70%, var(--bg)); margin-top: 3px; }
/* 다 읽은 책 줄 */
.tg .shelf { display: grid; grid-template-columns: repeat(10, 1fr); gap: 12px; margin-top: 12px; }
.tg .shelf .pt { width: 100%; box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 4px 10px rgba(0,0,0,.2); }
.tg .shelf .e { aspect-ratio: 2 / 3; border-radius: 2px; border: 1px dashed color-mix(in srgb, var(--faint) 60%, transparent); }
.simnote { font-size: 12px; color: var(--muted); margin: 0 0 10px; }
`;
let st = document.getElementById('proto9-css'); if (!st) { st = document.createElement('style'); st.id = 'proto9-css'; document.head.appendChild(st); }
st.textContent = css;

const K = ['#e9d9b8', '#c9d3de', '#dcc9b6', '#cfd9c4', '#e6c9c6', '#d8d2e6'];
let ki = 0; const nk = () => K[(ki++) % K.length];
const short = (t, n = 12) => t.length > n ? t.slice(0, n) + '…' : t;
const coverCell = (b, line, stars) => `<div class="cl cv" style="--k:${nk()}">${cover(b)}<div class="lbl"><b>${esc(b.t)}</b>${stars ? `<span class="s">${esc(stars)}</span>` : esc(line || b.by || '')}</div></div>`;
const paperCell = (t, src, hl) => `<div class="cl paper" style="--k:${nk()}"><div class="card"><div class="t">${hl ? `<span class="mk" style="--c:var(--hl-${hl})">${esc(t)}</span>` : esc(t)}</div><div class="src">${esc(src)}</div></div></div>`;
const textCell = (hd, num, unit, p) => `<div class="cl tx" style="--k:#ffffff;--ka:0%"><div class="hd">${hd}</div><div><div class="num">${num}<small>${unit}</small></div><p>${p}</p></div></div>`;

function rng(seed) { let s = seed; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; }

function simData(r) {
  const R = rng(7), pool = (LX.wish || []).filter(b => b.cv);
  const pick = () => pool[Math.floor(R() * pool.length)];
  const notes = [...r.books.flatMap(b => b.ts), ...r.months.flatMap(m => m.ts)].filter(Boolean);
  const sents = Object.values(r.expr.ws).flat();
  const months = r.months.map((m, i) => { const bk = [pick(), pick()].map(b => ({ ...b, n: 2 + Math.floor(R() * 10) })); return { m: m.m, n: bk[0].n + bk[1].n, ts: [notes[i % notes.length]], bk }; });
  const order = [...pool].sort(() => R() - .5);
  const books = order.slice(0, 3).map((b, i) => ({ ...b, u: '#', n: [26, 17, 11][i], ts: [notes[i % notes.length]] }));
  const read = order.slice(0, 18).map(b => ({ ...b, u: '#', st: '★★★★★'.slice(0, 3 + Math.floor(R() * 3)) }));
  return { months, books, read, n: months.reduce((a, m) => a + m.n, 0), sents };
}

window.renderReading = function () {
  ki = 0;
  const r = DATA.reading, SIM = !!window.__SIM;
  const sim = SIM ? simData(r) : null;
  const months = SIM ? sim.months : r.months.map(x => ({ ...x, bk: (LX.mb[x.m]?.bk || []).filter(b => b.cv) }));
  const books = SIM ? sim.books : r.books;
  const rated = SIM ? sim.read : r.read.list;
  const thisYear = SIM ? sim.n : r.thisYear;
  const last = [...months].reverse().find(x => x.n && x.ts?.length);
  const sents = SIM ? sim.sents : Object.values(r.expr.ws).flat();
  const s0 = sents[0], s1 = sents[1] || sents[0];
  const sb = b => ({ t: b, cv: LX.cv[b], u: '#' });

  const monthCell = `<div class="cl w2" style="--k:#ffffff;--ka:0%"><div class="hd">달마다 생각을 남긴 책</div><div class="mo">${months.map(x => `<div class="m">${x.bk[0] ? cover({ ...x.bk[0], u: '#' }) : '<div class="e"></div>'}${+x.m.slice(5)}월${x.n ? ` <b>${x.n}</b>` : ''}</div>`).join('')}</div></div>`;
  const amax = Math.max(1, ...r.areas.map(a => a.n));
  const areaCell = `<div class="cl" style="--k:#ffffff;--ka:0%"><div class="hd">생각이 향한 곳</div><div class="ar">${r.areas.map(a => `<div style="display:block"><div style="display:flex;justify-content:space-between"><span>${esc(a.k)}</span><span>${a.n}</span></div><i style="width:${100 * a.n / amax}%"></i></div>`).join('')}</div></div>`;
  const slots = SIM ? 20 : 10;
  const shelfCell = `<div class="cl w4" style="--k:#ffffff;--ka:0%"><div class="hd">올해 다 읽은 책 ${rated.length}권${SIM ? '' : ` · ${Math.max(0, 5 - r.read.rated)}권 더 별점을 매기면 책 취향 분석이 열려요`}</div><div class="shelf">${rated.slice(0, slots).map(b => cover(b)).join('')}${'<div class="e"></div>'.repeat(Math.max(0, slots - rated.length))}</div></div>`;

  const cells = [
    textCell('쌓은 생각', thisYear, '개', `올해 쌓은 생각${SIM ? '' : ` · 작년 ${r.lastYear}개<br>이번 달 ${r.now}개, 지난달 ${r.prev}개`}`),
    books[0] ? coverCell(books[0], `생각 ${books[0].n}개`) : '',
    last ? paperCell(last.ts[0], `가장 최근에 쌓은 생각 · ${+last.m.slice(5)}월`) : '',
    books[1] ? coverCell(books[1], `생각 ${books[1].n}개`) : '',
    monthCell,
    books[2] ? coverCell(books[2], `생각 ${books[2].n}개`) : '',
    areaCell,
    s0 ? coverCell(sb(s0.b), '붙잡은 문장') : '',
    s0 ? paperCell(s0.t, `『${s0.b}』`, s0.best ? 'b' : s0.u === '흐름' ? 'f' : 's') : '',
    rated[0] ? coverCell(rated[0], '', rated[0].st || '별점 전') : '',
    rated[1] ? coverCell(rated[1], '', rated[1].st || '별점 전') : '',
  ];
  if (SIM) cells.push(coverCell(rated[2], '', rated[2].st), paperCell(s1.t, `『${s1.b}』`, 's'), coverCell(rated[3], '', rated[3].st), coverCell(rated[4], '', rated[4].st));
  cells.push(shelfCell);
  document.getElementById('app').innerHTML = (SIM ? `<p class="simnote">가정: 읽고 싶은 책까지 올해 다 읽었다면 (표지만 실제, 숫자·배치는 임의)</p>` : '') + `<div class="tg">${cells.join('')}</div>`;
};
render();
return 'ok';
})()
