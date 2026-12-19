(() => {
const KC = { '영화': '#337ea9', '시리즈': '#d9730d', '예능': '#9065b0', '애니메이션': '#337ea9' };
const css = `
.hero.fan2 { display: grid; grid-template-columns: 270px 1fr; gap: 26px; align-items: center; }
.hand { position: relative; height: 150px; }
.hand .pt { position: absolute; bottom: 0; width: 74px; border-radius: 3px; transform-origin: 50% 120%;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 3px 8px rgba(0,0,0,.18); transition: transform .25s cubic-bezier(.2,.8,.2,1); }
.hand:hover .pt { transform: rotate(var(--r2)) translateY(-4px) !important; }
.pile-row { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 14px; align-items: end; min-height: 120px; padding: 0 6px; }
.pile { position: relative; display: flex; flex-direction: column-reverse; align-items: center; }
.pile .sp { position: relative; display: block; height: 8px; border-radius: 1.5px; margin-top: 1px; aspect-ratio: auto; background-size: cover;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 -1px 0 rgba(0,0,0,.25), 0 1px 1.5px rgba(0,0,0,.18); transition: transform .15s; }
.pile .sp::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--kc); border-radius: 1.5px 0 0 1.5px; }
.pile .sp::after { content: ''; position: absolute; right: 5px; top: 2px; bottom: 2px; width: 9px; border-radius: 1px; background: rgba(255,255,255,.55); }
.pile .sp:hover { transform: translateX(6px) !important; }
.pile .stand { width: 44px; margin-bottom: 2px; transform: rotate(-4deg); }
.floor { height: 3px; border-radius: 2px; background: linear-gradient(var(--faint), var(--line)); box-shadow: 0 2px 4px rgba(0,0,0,.08); margin-top: 1px; }
.ylab2 { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 14px; padding: 0 6px; margin-top: 7px; text-align: center; }
.ylab2 span { justify-self: center; font-size: 11.5px; font-weight: 600; padding: 1px 8px 2px; background: var(--bg); border: 1px solid var(--line); border-top: 0; border-radius: 0 0 4px 4px; box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.ylab2 small { display: block; font-weight: 400; font-size: 10.5px; color: var(--muted); }
.leg2 { display: flex; gap: 12px; font-size: 11.5px; color: var(--muted); margin-top: 12px; }
.leg2 i { display: inline-block; width: 4px; height: 10px; border-radius: 1px; margin-right: 5px; vertical-align: -1px; }
.ax2 { display: grid; gap: 6px; }
.ax2 .row { display: grid; grid-template-columns: 34px 1fr 64px; gap: 8px; align-items: end; }
.ax2 .nm { font-size: 13px; padding-bottom: 3px; }
.ax2 .bins { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; height: 84px; align-items: end; border-bottom: 1px solid var(--line); }
.ax2 .bin { position: relative; height: 100%; }
.ax2 .bin .pt { position: absolute; left: 50%; width: 22px; margin-left: -11px; border-radius: 1.5px; box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 1px 3px rgba(0,0,0,.2); }
.ax2 .bin b { position: absolute; left: 0; right: 0; text-align: center; font-size: 10px; font-weight: 600; color: var(--muted); }
.ax2 .mt { font-size: 11px; color: var(--muted); text-align: right; padding-bottom: 3px; line-height: 1.3; }
.ax2 .mt b { display: block; font-family: "Noto Serif KR", serif; font-size: 17px; color: var(--text); }
.ax2 .sc5 { display: grid; grid-template-columns: 34px 1fr 64px; gap: 8px; font-size: 10px; color: var(--faint); }
.ax2 .sc5 div { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; text-align: center; }
.gmap { position: relative; height: 260px; margin: 4px 0 0; }
.gmap .base { position: absolute; left: 0; right: 0; border-top: 1px dashed var(--faint); }
.gmap .base span { position: absolute; left: 0; top: 2px; font-size: 10px; color: var(--faint); }
.gb { position: absolute; transform: translate(-50%, -50%); text-align: center; }
.gb .disc { display: block; border-radius: 50%; background: center 22%/cover no-repeat var(--line); box-shadow: 0 0 0 2.5px var(--bg), 0 0 0 4px var(--ring), 0 3px 8px rgba(0,0,0,.2); transition: transform .2s; }
.gb:hover .disc { transform: scale(1.12) rotate(-4deg); }
.gb .tg { position: absolute; left: 50%; top: 100%; transform: translate(-50%, 6px) rotate(var(--tr, -2deg)); white-space: nowrap; font-size: 11px; font-weight: 600;
  padding: 1px 7px 2px; border-radius: 3px; background: var(--tagbg); color: var(--tagc); box-shadow: 0 1px 2px rgba(0,0,0,.1); }
.gb[style*='--tagtop'] .tg { top: auto; bottom: 100%; transform: translate(-50%, -6px) rotate(var(--tr)); }
.gb.dim { opacity: .7; z-index: 0 !important; } .gb.dim .tg { display: none; }
.gmap .ax { position: absolute; right: 0; bottom: -2px; font-size: 10px; color: var(--faint); }
.memo-row { display: flex; gap: 16px; padding-top: 4px; }
.memo-it { position: relative; width: 70px; flex: none; }
.memo-it .pt { width: 70px; border-radius: 2px; }
.memo-it .nt { position: relative; margin: -16px -6px 0 4px; padding: 6px 6px 5px; background: var(--paper); color: #2b2925; font-size: 10.5px; line-height: 1.3; text-align: center;
  border-radius: 1.5px; box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 3px 8px rgba(0,0,0,.14); transform: rotate(var(--nr)); }
.memo-it .nt::before { content: ''; position: absolute; top: -6px; left: 50%; margin-left: -16px; width: 32px; height: 11px; background: var(--tape); transform: rotate(-4deg); }
.memo-it .nt b { display: block; font-family: "Noto Serif KR", serif; font-size: 16px; font-weight: 600; color: var(--ink); }
.memo-it .nt s { color: #8a8478; text-decoration: none; }

.pv { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.pv-row { display: flex; gap: 14px; padding: 4px 0 6px; }
.pv-it { position: relative; width: 52px; flex: none; }
.pv-it .pt { width: 52px; }
.pv-tag { position: absolute; right: -14px; bottom: -8px; display: flex; flex-direction: column; align-items: flex-end; min-width: 36px; padding: 3px 6px 3px 11px;
  background: #fbf7ef; color: #2b2925; border-radius: 2px 4px 4px 2px; clip-path: polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%);
  box-shadow: 0 1px 3px rgba(0,0,0,.2); transform: rotate(var(--tr)); transform-origin: 0 50%; line-height: 1.05; pointer-events: none;
  filter: drop-shadow(0 1px 1.5px rgba(0,0,0,.18)); }
.pv-tag::before { content: ''; position: absolute; left: 5px; top: 50%; width: 4px; height: 4px; margin-top: -2px; border-radius: 50%; background: var(--bg); box-shadow: inset 0 0 0 1px rgba(0,0,0,.25); }
.pv-tag s { font-size: 9.5px; color: #8a8478; }
.pv-tag b { font-family: "Noto Serif KR", serif; font-size: 14px; font-weight: 600; color: rgb(72,108,158); }
.pv-tag.lo b { color: #b5602f; }
.pv-dot { position: absolute; top: -8px; right: -10px; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center;
  font-family: "Noto Serif KR", serif; font-size: 12px; font-weight: 600; color: #2b2925; background: rgba(190,214,160,1);
  box-shadow: 0 1px 3px rgba(0,0,0,.22), inset 0 0 0 2px rgba(255,255,255,.5); transform: rotate(var(--tr)); pointer-events: none; }
.pv-dot.lo { background: rgba(247,186,150,1); }
.pv-pub { font-size: 10.5px; color: var(--muted); text-align: center; margin-top: 5px; }
`;
let st = document.getElementById('proto-css'); if (!st) { st = document.createElement('style'); st.id = 'proto-css'; document.head.appendChild(st); }
st.textContent = css;
const rnd = (s => () => (s = (s * 9301 + 49297) % 233280) / 233280)(7);

const oldHero = window._oldHero || heroMedia; window._oldHero = oldHero;
window.heroMedia = function (m) {
  const h = oldHero(m); if (!h) return h;
  const best = Object.entries(DATA.works).filter(([, w]) => w.p && w.sc != null).sort((a, b) => b[1].sc - a[1].sc).slice(0, 5);
  const n = best.length;
  return h.replace('<div class="hero">', `<div class="hero fan2"><div class="hand">${best.map(([id], i) => { const r = (i - (n - 1) / 2) * 9, x = 34 + i * 34; const w = W(id);
    return `<a class="pt" href="${w.u}" target="_blank" data-id="${id}" style="background-image:url('${w.p}');left:${x}px;transform:rotate(${r}deg);--r2:${(r * 1.6).toFixed(1)}deg;z-index:${i}"></a>`; }).join('')}</div><div>`).replace(/<\/div>$/, '</div></div>');
};

window.yearsSec = function (m) {
  if (m.years.length < 2) return '';
  const piles = m.years.map(y => {
    const ws = y.ids.map(id => [id, W(id)]).filter(x => x[1]);
    const best = ws.filter(x => x[1].sc != null && x[1].p).sort((a, b) => b[1].sc - a[1].sc)[0];
    const sp = ws.map(([id, w]) => { const wd = 74 + rnd() * 22, off = (rnd() - .5) * 14, rot = (rnd() - .5) * 2.4;
      return `<a class="pt sp" href="${w.u}" target="_blank" data-id="${id}" style="width:${wd.toFixed(0)}%;background:${w.c || '#888'};--kc:${KC[w.k] || '#9b9a97'};transform:translateX(${off.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)"></a>`; }).join('');
    const stand = best ? `<a class="pt stand" href="${best[1].u}" target="_blank" data-id="${best[0]}" style="background-image:url('${best[1].p}')"></a>` : '';
    return `<div class="pile">${sp}${stand}</div>`;
  }).join('');
  const s = m.shift;
  const head = s ? `${yr(s.early.from, s.early.to)}엔 <span class="mk">영화가 ${pct(s.early.movie)}</span>였는데, ${yr(s.late.from, s.late.to)}엔 <span class="mk" style="--c:var(--hl-series)">시리즈·예능이 ${pct(1 - s.late.movie)}</span>로 늘었어요.` : '';
  return sec('취향이 옮겨 간 길', '해마다 쌓인 작품 · 맨 위는 그해 가장 좋았던 한 편', head,
    `<div class="pile-row">${piles}</div><div class="floor"></div><div class="ylab2">${m.years.map(y => `<span>${y.y}<small>${flag(y.top?.[0])}</small></span>`).join('')}</div>
     <div class="leg2"><span><i style="background:${KC['영화']}"></i>영화</span><span><i style="background:${KC['시리즈']}"></i>시리즈</span><span><i style="background:${KC['예능']}"></i>예능</span><span style="margin-left:auto">책등 색 = 포스터 색</span></div>` +
    (s ? `<p class="cap">처음엔 ${flag(s.early.country)} 작품이 가장 많았고, 요즘은 ${flag(s.late.country)} 작품이 가장 많아요 · 애니메이션 ${pct(s.early.anime)} → ${pct(s.late.anime)}</p>` : ''), 'wide');
};

window.axesSec = function (m) {
  if (!m.axes.length) return '';
  const rows = m.axes.map(a => {
    const bins = a.ids.map((ids, i) => {
      const shown = ids.slice(0, 12), n = ids.length;
      const cards = shown.map((id, j) => { const w = W(id); if (!w) return ''; const r = (rnd() - .5) * 14;
        return `<a class="pt" href="${w.u}" target="_blank" data-id="${id}" style="bottom:${j * 2.2}px;transform:rotate(${r.toFixed(1)}deg);background-image:url('${w.p}');z-index:${j}"></a>`; }).join('');
      return `<div class="bin">${cards}${n ? `<b style="bottom:${(shown.length - 1) * 2.2 + 36}px">${n}</b>` : ''}</div>`;
    }).join('');
    const tag = a.sd >= 0.75 ? '넓게 퍼짐' : a.three >= 0.6 ? `3점 ${pct(a.three)}` : '';
    return `<div class="row"><span class="nm">${a.k}</span><div class="bins">${bins}</div><div class="mt"><b>${f2(a.avg)}</b>${tag}</div></div>`;
  }).join('');
  const sharp = m.axes.filter(a => a.sd >= 0.75).map(a => a.k), mus = m.axes.find(a => a.three >= .6);
  return sec('점수를 가르는 축', `세부 별점 ${m.full}편`, `<span class="mk">${join(sharp)}</span>${jo(join(sharp), '으로/로')} 점수를 갈라요.`,
    `<div class="ax2">${rows}<div class="sc5"><span></span><div>${[1, 2, 3, 4, 5].map(i => `<span>${i}점</span>`).join('')}</div><span></span></div></div>` +
    (mus ? `<p class="cap">${mus.k}은 대부분 3점이에요 · 포스터 더미 = 그 점수를 받은 작품</p>` : ''));
};

window.genreSec = function (m) {
  const gs = m.genres.filter(g => g.avg != null); if (gs.length < 4) return '';
  const note = m.genreNote || {}, low = new Set(note.often_low || []), hot = new Set([...(note.often_low || []), ...(note.rare_high || []), ...(note.often_high || [])]);
  const xmax = Math.max(...gs.map(g => g.n)) * 1.08, ys = gs.map(g => g.avg);
  const ymin = Math.min(...ys) - .12, ymax = Math.max(...ys) + .12, H = 260;
  const X = n => 6 + 86 * n / xmax, Y = v => 14 + (H - 46) * (1 - (v - ymin) / (ymax - ymin));
  const badges = gs.map((g, i) => {
    const best = g.ids.map(id => [id, W(id)]).filter(x => x[1] && x[1].p).sort((a, b) => (b[1].sc ?? 0) - (a[1].sc ?? 0))[0];
    const on = hot.has(g.k), d = on ? 22 + Math.sqrt(g.rn) * 5 : 6 + Math.sqrt(g.rn) * 2, isLow = low.has(g.k);
    const ring = isLow ? 'rgba(222,128,72,.9)' : on ? 'rgba(72,108,158,.8)' : 'var(--line)';
    const tagbg = isLow ? 'rgba(247,150,92,.28)' : 'rgba(158,192,118,.42)';
    const k = popKey(() => `<div class="h">${g.k}</div><div class="m">${g.n}편 · 평균 ${f2(g.avg)} (별점 ${g.rn}편)</div>${popPosters(g.ids)}`);
    return `<div class="gb ${on ? '' : 'dim'}" data-pop="${k}" style="left:${X(g.n).toFixed(1)}%;top:${Y(g.avg).toFixed(1)}px;--ring:${ring};--tagbg:${tagbg};--tagc:var(--text);--tr:${(i % 2 ? 2 : -2.5)}deg;${isLow && [...low].indexOf(g.k) % 2 ? '--tagtop:auto' : ''};z-index:${on ? 2 : 1}">
      <span class="disc" style="width:${d.toFixed(0)}px;height:${d.toFixed(0)}px;background-image:url('${on && best ? best[1].p : ''}')${on ? '' : ';background-color:var(--faint);box-shadow:none'}"></span><span class="tg">${g.k}</span></div>`;
  }).join('');
  const head = note.often_low?.length ? `자주 보는 <span class="mk red">${join(note.often_low)}</span>엔 점수가 짜요.` : '자주 보는 장르와 좋아하는 장르가 비슷해요.';
  return sec('자주 보는 장르 · 좋아하는 장르', '위로 갈수록 점수 높음 · 배지 = 그 장르 최애', head,
    `<div class="gmap"><div class="base" style="top:${Y(m.base).toFixed(1)}px"><span>내 평균 ${f2(m.base)}</span></div>${badges}<span class="ax">많이 본 장르 →</span></div>` +
    (note.rare_high?.length ? `<p class="cap">적게 봤어도 점수가 높은 <b>${join(note.rare_high)}</b> — 다음에 고를 때 눈여겨볼 곳이에요.</p>` : ''));
};

window.publicSec = function (m) {
  const p = m.public; if (!p) return '';
  const V = window.PUBV || 'tag';
  const it = (x, lo, i) => {
    if (V === 'tag') return `<div class="pv-it">${poster(x.id)}<span class="pv-tag ${lo ? 'lo' : ''}" style="--tr:${i % 2 ? 7 : -6}deg"><s>${f1(x.pub)}</s><b>${f1(x.me)}</b></span></div>`;
    return `<div class="pv-it">${poster(x.id)}<span class="pv-dot ${lo ? 'lo' : ''}" style="--tr:${i % 2 ? 8 : -8}deg">${f1(x.me)}</span><div class="pv-pub">대중 ${f1(x.pub)}</div></div>`;
  };
  return sec('나 vs 대중', `TMDB와 비교한 ${p.n}편`,
    `대중보다 평균 <span class="mk">${f1(Math.abs(p.gap))}점</span> ${p.gap < 0 ? '짜게' : '후하게'} 줘요.`,
    `<div class="pv"><div><div class="sub">나만 더 좋아한</div><div class="pv-row">${p.mine.map((x, i) => it(x, false, i)).join('')}</div></div>
     <div><div class="sub">다들 좋다는데 나는</div><div class="pv-row">${p.theirs.map((x, i) => it(x, true, i + 1)).join('')}</div></div></div>` +
    (V === 'tag' ? `<p class="cap">가격표 = <s>대중 점수</s> → 내 점수</p>` : ''));
};
render();
return 'ok';
})()
