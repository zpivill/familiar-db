// The Story board (#story): the one main copy of the story and lore, drawn from the `board` field of the story page in data/wiki.json.
// Timeline (chapters x people), cast with faces, who knows what, a schematic map, rules of the world, plot holes and the Later lane.
// One switch flips every card between what the player believes (Seems) and what is true.

let boardTrue = false;

// A simple, low-detail face per person: skin, hair colour, hair style, eyes and one extra. Distinct on purpose, not art.
function face(f, size = 64) {
  const h = f.hair, s = f.skin, ink = '#2a2a30';
  const fringe = {
    short: `<path d="M15 34Q14 13 32 12Q50 13 49 34Q46 21 32 21Q19 21 15 34Z" fill="${h}"/>`,
    spiky: `<path d="M14 34L11 17L20 21L21 8L28 17L32 4L36 17L43 8L44 21L53 17L50 34Q46 21 32 21Q18 21 14 34Z" fill="${h}"/>`,
    slick: `<path d="M15 33Q14 12 34 12Q50 13 49 31Q44 17 26 22Q19 25 15 33Z" fill="${h}"/><path d="M26 13Q30 17 27 22" stroke="${ink}" stroke-opacity=".3" fill="none"/>`,
  };
  const back = {
    long: `<path d="M12 30Q11 9 32 9Q53 9 52 30L55 62H43L45 34H19L21 62H9Z" fill="${h}"/>`,
    tied: `<ellipse cx="51" cy="42" rx="5" ry="15" fill="${h}"/>`,
    bun: `<circle cx="32" cy="9" r="7" fill="${h}"/>`,
  };
  const front = {
    long: fringe.short, tied: fringe.short, bun: fringe.short, short: fringe.short, spiky: fringe.spiky, slick: fringe.slick,
    cap: `${fringe.short}<path d="M14 27Q15 10 32 10Q49 10 50 27Z" fill="#2f4b7c"/><path d="M14 27H56Q52 32 14 30Z" fill="#23385d"/>`,
    hood: `<path d="M7 62Q5 9 32 7Q59 9 57 62H48Q51 30 32 25Q13 30 16 62Z" fill="${h}"/>`,
    bandana: `${fringe.short}<path d="M15 26Q32 19 49 26L49 31Q32 24 15 31Z" fill="#c8402e"/><path d="M49 28L56 24L55 33Z" fill="#c8402e"/>`,
  };
  const eyes = {
    round: `<circle cx="25" cy="37" r="2.6" fill="${ink}"/><circle cx="39" cy="37" r="2.6" fill="${ink}"/>`,
    sharp: `<path d="M21 36L29 38L21 39Z M43 36L35 38L43 39Z" fill="${ink}"/>`,
    tired: `<path d="M22 37H29M35 37H42" stroke="${ink}" stroke-width="2.2"/><path d="M22 39Q25.5 41 29 39M35 39Q38.5 41 42 39" stroke="${ink}" fill="none"/>`,
    calm: `<path d="M22 37Q25.5 40 29 37M35 37Q38.5 40 42 37" stroke="${ink}" stroke-width="2" fill="none"/>`,
  };
  const extra = {
    glasses: `<g stroke="${ink}" stroke-width="1.6" fill="none"><circle cx="25" cy="37" r="5.5"/><circle cx="39" cy="37" r="5.5"/><path d="M30.5 37H33.5"/></g>`,
    plaster: `<rect x="38" y="43" width="8" height="4" rx="1" fill="#f3e2b0" transform="rotate(-20 42 45)"/>`,
    circlet: `<path d="M17 28Q32 22 47 28" stroke="#d6a72c" stroke-width="2.5" fill="none"/><circle cx="32" cy="24.5" r="2.5" fill="#6fcfe0"/>`,
    scar: `<path d="M36 30L44 44" stroke="#8a2b2b" stroke-width="2"/>`,
    mask: `<path d="M17 42Q32 48 47 42L46 52Q32 58 18 52Z" fill="#2a2a30"/>`,
    beard: `<path d="M17 42Q18 58 32 58Q46 58 47 42Q40 50 32 50Q24 50 17 42Z" fill="${h}"/>`,
    headset: `<path d="M13 36Q12 12 32 12Q52 12 51 36" stroke="#333" stroke-width="3" fill="none"/><rect x="10" y="32" width="6" height="10" rx="2" fill="#333"/><path d="M13 42Q14 50 24 49" stroke="#333" stroke-width="1.6" fill="none"/>`,
    mark: `<circle cx="32" cy="27" r="2" fill="#c8402e"/>`,
    monocle: `<circle cx="39" cy="37" r="5.5" stroke="#d6a72c" stroke-width="1.6" fill="none"/><path d="M44 40Q48 48 45 56" stroke="#d6a72c" fill="none"/>`,
  };
  const mouth = f.extra === 'mask' ? '' : '<path d="M28 47Q32 49 36 47" stroke="#2a2a30" stroke-width="1.6" fill="none"/>';
  return `<svg class="face" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="var(--line)"/>${back[f.style] || ''}
    <ellipse cx="32" cy="37" rx="16" ry="18" fill="${s}"/>${eyes[f.eyes] || eyes.round}${mouth}${front[f.style] || ''}${extra[f.extra] || ''}</svg>`;
}

function renderBoard(p) {
  const b = p.board, chap = id => b.chapters.find(c => c.id === id);
  const castBy = id => b.cast.find(c => c.id === id);
  const both = (n, tr) => `<span class="sn">${esc(n)}</span><span class="st${tr ? ' is-true' : ''}">${esc(tr || n)}</span>`;
  const pins = hs => (hs || []).map(n => { const h = b.holes.find(x => x.n === n);
    return `<a class="pin ${h.s}" href="#story" data-jump="hole-${n}" title="Plot hole #${n}: ${esc(h.t)}">${n}</a>`; }).join('');
  const sec = (id, title, body, sub = '') => `<section id="sb-${id}"><h2>${title}</h2>${sub ? `<p class="hint">${sub}</p>` : ''}${body}</section>`;

  // Timeline: a lane per person, a column per chapter.
  const head = `<div class="tl-corner"></div>${b.chapters.map(c => `<div class="tl-ch"><b>${esc(c.t)}</b><small>${esc(c.sub)}</small></div>`).join('')}`;
  const rows = b.lanes.map(l => {
    const who = castBy(l.id);
    const label = `<div class="tl-lane">${who ? face(who.face, 28) : ''}<span>${esc(l.t)}</span></div>`;
    return label + b.chapters.map(c => `<div class="tl-cell">${b.cards.map((k, i) => [k, i]).filter(([k]) => k.c === c.id && k.l === l.id).map(([k, i]) => `
      <div class="sc${k.tr ? ' has-true' : ''}${k.holes?.some(n => b.holes.find(h => h.n === n).s === 'open') ? ' holed' : ''}" id="card-${i}">
        <div class="sc-t">${esc(k.t)}${pins(k.holes)}</div>${k.n || k.tr ? `<p>${both(k.n || '…', k.tr)}</p>` : ''}
        ${k.link ? `<a class="sc-link" href="#${k.link}">Scenes</a>` : ''}</div>`).join('')}</div>`).join('');
  }).join('');
  const timeline = `<div class="tl-scroll"><div class="tl" style="--cols:${b.chapters.length}">${head}${rows}</div></div>`;

  // Who knows what, and from when.
  const kCols = [...new Set(b.knows.flatMap(k => Object.keys(k.who)))].map(castBy);
  const when = (v, k) => v === 'always' ? '<span class="kn early">From the start</span>' : v === 'never' ? '<span class="kn never">Never</span>'
    : v === '?' ? `<span class="kn unknown">Unknown</span>${pins(k.holes)}` : v ? `<span class="kn">${esc(chap(v).t)}</span>` : '<span class="kn none">—</span>';
  const knows = `<div class="scroll"><table class="design knows"><thead><tr><th>Secret</th>${kCols.map(c => `<th>${face(c.face, 28)}<br>${esc(c.name)}</th>`).join('')}</tr></thead>
    <tbody>${b.knows.map(k => `<tr><td><b>${esc(k.t)}</b>${k.note ? `<br><small class="hint">${esc(k.note)}</small>` : ''}</td>${kCols.map(c => `<td>${when(k.who[c.id], k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  // Cast cards: face, seems, true, and what they know.
  const cast = `<div class="cast">${b.cast.map(c => {
    const kn = b.knows.filter(k => k.who[c.id] && k.who[c.id] !== 'never').map(k => `<li>${esc(k.t)}: ${when(k.who[c.id], k)}</li>`).join('');
    return `<div class="cc">${face(c.face, 72)}<div><b>${esc(c.name)}</b><div class="hint">${esc(c.role)}</div>
      <p>${both(c.seems, c.true)}</p>${c.also ? `<small class="hint">${esc(c.also)}</small>` : ''}${kn ? `<ul class="kl">${kn}</ul>` : ''}</div></div>`;
  }).join('')}</div>`;

  const rules = `<dl class="rules">${b.rules.map(r => `<div><dt>${esc(r.t)}</dt><dd>${both(r.n, r.tr)}</dd></div>`).join('')}</dl>`;

  const holes = `<div class="holes">${b.holes.map(h => {
    const on = b.cards.map((k, i) => [k, i]).filter(([k]) => k.holes?.includes(h.n))
      .map(([k, i]) => `<a href="#story" data-jump="card-${i}">${esc(chap(k.c).t)} · ${esc(b.lanes.find(l => l.id === k.l).t)}</a>`).join(', ');
    return `<div class="hole ${h.s}" id="hole-${h.n}"><b><span class="pin ${h.s}">${h.n}</span> ${esc(h.t)}</b>
      ${h.q ? `<p>${esc(h.q)}</p>` : ''}${h.options.length ? `<ul>${h.options.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}
      ${h.fix ? `<p class="fix">${esc(h.fix)}</p>` : ''}${on ? `<small class="hint">Pinned on: ${on}</small>` : ''}</div>`;
  }).join('')}</div>`;

  const later = `<div class="later">${b.later.length ? b.later.map(l => `<div class="sc"><div class="sc-t">${esc(l.t)}</div><p>${esc(l.n)}</p><small class="hint">Parked ${esc(l.at)}</small></div>`).join('') : '<p class="hint">Nothing parked yet.</p>'}</div>`;

  const nav = [['timeline', 'Timeline'], ['cast', 'Cast'], ['knows', 'Who knows what'], ['map', 'Map'], ['rules', 'Rules of the world'], ['holes', 'Plot holes'], ['later', 'Later']];
  const open = b.holes.filter(h => h.s === 'open').length;
  $('#wiki').innerHTML = `<div class="board${boardTrue ? ' show-true' : ''}">
    <h1>${esc(p.title)}</h1><p class="lead">${esc(p.blurb)}</p><p class="hint">${esc(p.note)}</p>
    <div class="sb-bar">
      <div class="seg" role="group" aria-label="Show"><button type="button" data-mode="0" aria-pressed="${!boardTrue}">Seems</button><button type="button" data-mode="1" aria-pressed="${boardTrue}">True</button></div>
      <span class="hint"><span class="pin open">#</span> open plot hole (${open} left) · <span class="pin settled">#</span> settled · <span class="sw has-true"></span> card has a hidden truth</span>
      <nav class="sb-nav">${nav.map(([id, t]) => `<a href="#story" data-jump="sb-${id}">${t}</a>`).join('')}</nav>
    </div>
    ${sec('timeline', 'Timeline', timeline, 'Scroll sideways. "Scenes" opens the scene-by-scene script for that part.')}
    ${sec('cast', 'Cast', cast, 'One cast list: every page uses these names. Faces are placeholders to tell people apart, not art.')}
    ${sec('knows', 'Who knows what, and from when', knows)}
    ${sec('map', 'Map', storyMap(b, pins), 'Schematic, not the real layout. The routes between cities are where the Frays are.')}
    ${sec('rules', 'Rules of the world', rules)}
    ${sec('holes', 'Plot holes', holes, 'One at a time: r picks an option (or a new one), the cards change, a decision log line goes on the Design page, and the pin turns green.')}
    ${sec('later', 'Later', later, 'Plot freeze: once the holes are done, new story ideas land here instead of in the story. They are reviewed once, after VS1 is playable.')}
  </div>`;
}

// Six arenas on a ring, routes (with Frays) between neighbours, seam lines to the summit core in the middle.
function storyMap(b, pins) {
  const cities = [['Reykjavík', 'Water', 'Ice'], ['Hawaii', 'Fire', 'Earth'], ['Cape Town', 'Wind', 'Beast'],
    ['Akihabara', 'Lightning', 'Tech'], ['Kyoto', 'Light', 'Spirit'], ['Prague', 'Dark', 'Blood']];
  const cx = 300, cy = 215, r = 160;
  const pt = (i, rad = r, turn = 0) => { const a = -Math.PI * 5 / 6 + i * Math.PI / 3 + turn; return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; };
  const fray = (x, y) => `<path d="M${x - 9} ${y}l4-6 4 10 4-10 4 6" stroke="#9b7be0" stroke-width="2.5" fill="none"/>`;
  let s = '';
  cities.forEach((_, i) => { const [x, y] = pt(i), [x2, y2] = pt((i + 1) % 6);
    s += `<line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}" stroke="var(--muted)" stroke-dasharray="4 5"/>`;
    s += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="var(--text)" stroke-width="2"/>${fray((x + x2) / 2, (y + y2) / 2)}`; });
  cities.forEach(([n, t1, t2], i) => { const [x, y] = pt(i), [kx, ky] = pt(i, r + 40, 0.22);
    s += `<circle cx="${x}" cy="${y}" r="22" fill="var(--${t1})" stroke="var(--${t2})" stroke-width="6"/>
      <text x="${x}" y="${y + 5}" text-anchor="middle" class="mnum">${i + 1}</text>
      <text x="${x}" y="${y + (y < cy ? -32 : 42)}" text-anchor="middle" class="mlabel">${n}</text>
      <path d="M${kx} ${ky - 7}l2 5h5l-4 3 2 6-5-4-5 4 2-6-4-3h5z" fill="#d6a72c"/>`; });
  const [hx, hy] = pt(0, r + 10);
  s += `<circle cx="${hx - 34}" cy="${hy + 26}" r="5" fill="var(--text)"/><text x="${hx - 34}" y="${hy + 44}" text-anchor="middle" class="msmall">Hometown</text>`;
  s += `<circle cx="${cx}" cy="${cy}" r="26" fill="var(--panel)" stroke="var(--accent)" stroke-width="3"/><path d="M${cx} ${cy - 11}l9 11-9 11-9-11z" fill="var(--accent)"/>
    <text x="${cx}" y="${cy + 44}" text-anchor="middle" class="mlabel halo">League summit: the Circle, the core</text>`;
  s += `<circle cx="540" cy="60" r="20" fill="none" stroke="var(--muted)" stroke-dasharray="3 4"/><text x="540" y="66" text-anchor="middle" class="mlabel">?</text>
    <text x="540" y="96" text-anchor="middle" class="msmall">The sacrificed city</text>`;
  const legend = `<p class="hint map-legend"><span class="sw" style="background:var(--Water)"></span> arena on a node (fill and ring = its two types) ·
    <svg width="22" height="12"><path d="M2 8l4-6 4 10 4-10 4 6" stroke="#9b7be0" stroke-width="2.5" fill="none"/></svg> Fray on a route ·
    <span style="color:#d6a72c">★</span> Knot (hidden, legendaries) · dashed = seam lines to the core · ${pins([10])} where was it?</p>`;
  return `<div class="smap"><svg viewBox="0 0 600 430" role="img" aria-label="Schematic region map">${s}</svg>${legend}</div>`;
}

document.addEventListener('click', e => {
  const m = e.target.closest('.board [data-mode]');
  if (!m) return;
  boardTrue = m.dataset.mode === '1';
  const el = $('.board');
  el.classList.toggle('show-true', boardTrue);
  el.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === m));
});
