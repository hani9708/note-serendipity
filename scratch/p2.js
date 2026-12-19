(() => {
const PAPER = { '책·직접': ['#f5ecd6', '#d9c9a3'], '롱블랙': ['#34322f', '#1d1c1a'], '밀리의 서재': ['#dbe8f3', '#b4cbe0'], '봄봄': ['#f5dde2', '#e2b9c2'] };
const TAPE = ['rgba(158,192,118,.55)', 'rgba(108,176,238,.42)', 'rgba(247,150,92,.42)', 'rgba(200,170,120,.5)', 'rgba(170,160,210,.45)', 'rgba(150,150,140,.35)'];
const FLAG = ['#b4d48c', '#8cc4f0', '#f4ac80', '#e8cf7a'];
const css = `
.memo-m { display: grid; grid-template-columns: repeat(12, 1fr); gap: 6px; height: 92px; align-items: end; margin-top: 18px; }
.memo-m .col { display: flex; flex-direction: column-reverse; align-items: center; height: 100%; cursor: default; }
.memo-m .cd { display: block; width: 100%; max-width: 30px; height: 5px; margin-top: 1px; border-radius: 1px; background: var(--pp); border-top: 1px solid var(--pe);
  box-shadow: 0 1px 1.5px rgba(0,0,0,.14); transition: transform .15s; }
.memo-m .col:hover .cd { transform: translateY(-1px); }
.memo-m .col.zero .cd { background: none; border: 1px dashed var(--line); height: 4px; box-shadow: none; }
.memo-m .col.now .cd:last-child { box-shadow: 0 1px 1.5px rgba(0,0,0,.14), 0 -3px 0 -1px var(--bg), 0 -4px 0 -1px var(--faint); }
.papl { display: flex; gap: 12px; font-size: 11.5px; color: var(--muted); margin-top: 8px; flex-wrap: wrap; }
.papl i { display: inline-block; width: 12px; height: 8px; border-radius: 1px; margin-right: 5px; vertical-align: 0; box-shadow: 0 1px 1px rgba(0,0,0,.15); }
.tabbed { display: flex; gap: 30px; align-items: flex-start; padding: 18px 0 4px 2px; }
.tb { position: relative; width: 70px; flex: none; text-align: left; cursor: default; }
.tb .pt { width: 70px; position: relative; z-index: 2; border-radius: 1px 3px 3px 1px; box-shadow: inset 3px 0 4px -2px rgba(0,0,0,.25), 0 0 0 1px rgba(0,0,0,.05), 0 3px 8px rgba(0,0,0,.18); }
.tb .flags { position: absolute; z-index: 1; top: 0; left: 50px; height: 105px; width: 32px; }
.tb .flags i { position: absolute; right: 0; width: 30px; height: 5px; box-shadow: 0 1px 1px rgba(0,0,0,.12); border-radius: 0 1.5px 1.5px 0; opacity: .92; transition: right .2s; }
.tb .flags.top { top: -9px; left: 6px; right: 6px; height: 12px; bottom: auto; width: auto; }
.tb .flags.top i { top: 0; right: auto; width: 5px; height: 12px; border-radius: 1.5px 1.5px 0 0; }
.tb:hover .flags i { right: -3px; }
.tb .nm { font-size: 12px; line-height: 1.3; margin-top: 8px; word-break: keep-all; }
.tb .nm b { font-family: "Noto Serif KR", serif; font-weight: 600; font-size: 15px; display: block; }
.tb .nm small { color: var(--muted); font-size: 11px; }
.tapes { display: grid; grid-template-columns: auto 1fr auto; gap: 9px 10px; align-items: center; font-size: 13px; }
.tapes > * { cursor: default; }
.tapes .lb { white-space: nowrap; }
.tapes .lb.on { font-weight: 600; }
.tapes .tp { position: relative; height: 13px; }
.tapes .tp i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--tc); transform: rotate(var(--tr)); transform-origin: left center;
  clip-path: polygon(0 8%, 3px 30%, 0 52%, 3px 74%, 0 96%, 100% 92%, calc(100% - 3px) 70%, 100% 48%, calc(100% - 3px) 26%, 100% 4%); transition: filter .15s; }
.tapes .tp:hover i, .tapes .tp.on i { filter: saturate(1.6) brightness(.95); }
.tapes .n { font-size: 11.5px; color: var(--muted); text-align: right; }
.slip { position: relative; margin-top: 22px; padding: 16px 16px 12px; background: #fbf7ef; color: #2b2925; border-radius: 2px; transform: rotate(-.8deg);
  box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 5px 14px rgba(0,0,0,.12); min-height: 72px; max-width: 420px; }
.slip::before { content: ''; position: absolute; top: -8px; left: 50%; margin-left: -28px; width: 56px; height: 16px; background: rgba(200,182,140,.55); transform: rotate(-3deg); }
.slip .tx { font-family: "Noto Serif KR", serif; font-size: 14.5px; line-height: 1.85; word-break: keep-all; }
.slip .tx .mk { background-size: 100% 46%; }
.slip .src { font-size: 11.5px; color: #8a8478; margin-top: 4px; }
`;
let st = document.getElementById('proto2-css'); if (!st) { st = document.createElement('style'); st.id = 'proto2-css'; document.head.appendChild(st); }
st.textContent = css;

window.renderReading = function () {
  const r = DATA.reading;
  const months = r.months.map((x, i) => {
    const k = popKey(() => `<div class="h">${x.m.slice(0, 4)}년 ${+x.m.slice(5)}월 · ${x.n}개</div>${x.ts.length ? `<ul>${x.ts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<div class="m">쌓은 생각이 없어요</div>'}`);
    if (!x.n) return `<div class="col zero" data-pop="${k}"><span class="cd"></span></div>`;
    const cards = SRC_ORDER.flatMap(s => Array(x.src?.[s] || 0).fill(s));
    const rot = j => ((j * 37 + i * 11) % 7 - 3) * .6, off = j => ((j * 53 + i * 7) % 5 - 2);
    return `<div class="col ${i === r.months.length - 1 ? 'now' : ''}" data-pop="${k}">${cards.map((s, j) => `<span class="cd" style="--pp:${PAPER[s][0]};--pe:${PAPER[s][1]};transform:translateX(${off(j)}px) rotate(${rot(j).toFixed(1)}deg)"></span>`).join('')}</div>`;
  }).join('');
  const diff = r.now - r.prev;
  const usedSrc = SRC_ORDER.filter(s => r.src.some(x => x[0] === s));
  const s1 = sec('쌓은 생각', '스택 노트 = 쪽지 한 장', '',
    `<div class="hero2"><span class="big" style="--ink:var(--i-book)">${r.thisYear}</span><span class="t">올해 쌓은 생각<small>${r.lastYear ? `작년 ${r.lastYear}개 · ` : ''}가장 많이 쌓은 달 ${+r.best.m.slice(5)}월 (${r.best.n}개)</small></span></div>
     <div class="memo-m">${months}</div><div class="mlab">${r.months.map((x, i) => `<span class="${i === r.months.length - 1 ? 'now' : ''}">${+x.m.slice(5)}</span>`).join('')}</div>
     <div class="papl">${usedSrc.map(s => `<span><i style="background:${PAPER[s][0]};border-top:1px solid ${PAPER[s][1]}"></i>${s} ${r.src.find(x => x[0] === s)[1]}</span>`).join('')}</div>
     <p class="cap">이번 달 <b>${r.now}개</b>${r.prev ? ` · 지난달 ${r.prev}개${diff < 0 ? ` — ${-diff}개 더 쌓으면 지난달만큼이에요` : diff > 0 ? ` — 벌써 지난달보다 ${diff}개 더` : ' — 지난달만큼 쌓았어요'}` : ''}</p>`);
  const s2 = sec('생각을 가장 많이 남긴 곳', `스택 노트 ${r.stacks}개 · 인덱스 탭 = 노트`,
    r.books[0] ? `『<span class="mk book">${esc(r.books[0].t)}</span>』에서 ${pct(r.books[0].n / r.stacks)}가 나왔어요.` : '',
    `<div class="tabbed">${r.books.map((b, bi) => {
      const nf = Math.min(b.n, 14), c = TAPE[bi % TAPE.length];
      const flags = Array.from({ length: nf }, (_, j) => `<i style="top:${(6 + j * (88 / Math.max(nf, 1))).toFixed(1)}%;background:${FLAG[(bi + j) % 4]};right:${(j % 3) * 2}px"></i>`).join('');
      return `<div class="tb" data-pop="${popKey(() => `<div class="h">${esc(b.t)} · ${b.n}개</div><ul>${b.ts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`)}"><span class="flags">${flags}</span>${cover(b)}<div class="nm"><b>${b.n}</b>${esc(b.t)}<br><small>${esc(b.by || '')}</small></div></div>`;
    }).join('')}</div>`);
  const amax = Math.max(1, ...r.areas.map(a => a.n));
  const tapeRow = (lab, n, max, i, attr) => `<span class="lb" ${attr}>${esc(lab)}</span><span class="tp" ${attr}><i style="width:${Math.max(8, 100 * n / max)}%;--tc:${TAPE[i % TAPE.length]};--tr:${((i * 37) % 5 - 2) * .5}deg"></i></span><span class="n" ${attr}>${n}</span>`;
  const s3 = r.areas.length ? sec('생각이 향한 곳', '스택 노트에 연결한 영역',
    `읽으면서 가장 자주 <span class="mk book">${esc(r.areas[0].k)}</span>${jo(r.areas[0].k, '을/를')} 생각했어요.`,
    `<div class="tapes">${r.areas.map((a, ai) => tapeRow(a.k, a.n, amax, ai, `data-pop="${popKey(() => `<div class="h">${esc(a.k)} · ${a.n}개</div><ul>${a.ts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`)}"`)).join('')}</div>`) : '';
  const e = r.expr, wmax = Math.max(1, ...e.why.map(w => w[1]));
  const s4 = e.n ? sec('내가 붙잡는 문장', `책 속 문장 ${e.n}개`,
    e.why.length ? `<span class="mk pink">${esc(e.why[0][0])}</span>${jo(e.why[0][0], '이/가')} 남는 문장을 붙잡아요.` : '왜 좋았는지 태그를 붙이면 문장 취향이 보여요.',
    (e.why.length ? `<div class="tapes">${e.why.map(([t, n], ti) => tapeRow(t, n, wmax, ti + 1, `data-s="${esc(t)}"`)).join('')}</div><div class="slip" id="ws"></div>` : '') +
    (e.n - e.tagged > 0 ? `<p class="cap">태그를 붙인 문장 ${e.tagged} / ${e.n}개 · 나머지 ${e.n - e.tagged}개에 태그를 붙이면 문장 취향이 더 또렷해져요.</p>` : '')) : '';
  const left = Math.max(0, 5 - r.read.rated);
  const s5 = sec('책 별점 분석', `완독 책 ${r.read.n}권`,
    left ? `<span class="mk book">${left}권</span>만 더 별점을 매기면 책 취향 분석이 열려요.` : '책 취향 분석을 열 수 있어요.',
    `<div class="slots">${r.read.list.map(b => cover(b)).join('')}${'<span class="blank">+</span>'.repeat(left)}</div>
     <div class="prog" style="--mc:var(--c-book);margin-top:14px;max-width:300px"><i style="width:${Math.min(100, 20 * r.read.rated)}%"></i></div>
     <p class="cap" style="margin-top:0">별점을 매긴 완독 책 ${r.read.rated} / 5권</p>`);
  document.getElementById('app').innerHTML = `<div class="grid">${[s1, s2, s3, s4, s5].join('')}</div>`;
  if (e.why.length) showSent(e.why[0][0]);
};
render();
return 'ok';
})()
