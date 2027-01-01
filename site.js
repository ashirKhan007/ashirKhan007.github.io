// Dark and light
{
  const root = document.documentElement, btn = document.getElementById('theme');
  const label = () => btn.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'light' ? 'dark' : 'light'} mode`);
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    label();
  });
  label();
}

// A line joins the cards and lights up while scrolling
{
  const main = document.querySelector('main'), cards = [...document.querySelectorAll('.card')], dots = [...document.querySelectorAll('.rail a')];
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'net'); svg.setAttribute('aria-hidden', 'true'); main.append(svg);
  let runs = [];
  const make = (tag, at) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); svg.append(n); return n; };
  const lay = () => {
    const o = main.getBoundingClientRect();
    const box = el => { const r = el.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
    svg.replaceChildren(); runs = [];
    svg.setAttribute('width', o.width); svg.setAttribute('height', main.scrollHeight);
    cards.slice(1).forEach((el, i) => {
      const a = box(cards[i]), b = box(el), l = Math.max(a.l, b.l), w = Math.min(a.r, b.r) - l, gap = b.t - a.b;
      const x1 = l + w * (i % 2 ? .34 : .74), x2 = l + w * (i % 2 ? .7 : .3), s = Math.sign(x2 - x1);
      const cut = Math.min(gap * .32, Math.abs(x2 - x1)), y = a.b + gap * .34;
      const pts = [[x1, a.b], [x1, y], [x1 + s * cut, y + cut], [x2, y + cut], [x2, b.t]];
      const d = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
      make('path', { d, class: 'dim' });
      const lit = make('path', { d, class: 'lit' }), len = lit.getTotalLength();
      lit.style.strokeDasharray = len;
      let at = 0;
      const nodes = pts.map((p, k) => {
        if (k) at += Math.hypot(p[0] - pts[k - 1][0], p[1] - pts[k - 1][1]);
        const g = make('g', { class: k % 4 ? 'node' : 'node pad', transform: `translate(${p[0]} ${p[1]})` });
        g.innerHTML = k % 4 ? '<circle r="7"/>' : '<circle class="halo" r="17"/><circle r="12"/><circle class="eye" r="4.5"/>';
        return { g, at };
      });
      runs.push({ lit, len, nodes, t: a.b, h: gap });
    });
    move();
  };
  const move = () => {
    const eye = innerHeight * .68, off = main.getBoundingClientRect().top, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    for (const r of runs) {
      const p = end ? 1 : Math.min(1, Math.max(0, (eye - off - r.t) / r.h)), on = r.len * p;
      r.lit.style.strokeDashoffset = r.len - on;
      for (const n of r.nodes) n.g.classList.toggle('on', p > 0 && on >= n.at - 1);
    }
    let now = 0;
    cards.forEach((el, i) => { const on = !i || end || el.getBoundingClientRect().top < eye; el.classList.toggle('on', on); if (end || el.getBoundingClientRect().top < innerHeight * .5) now = i; });
    dots.forEach((el, i) => { el.classList.toggle('on', i === now); i === now ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current'); });
  };
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; move(); }); } }, { passive: true });
  const size = new ResizeObserver(lay);
  size.observe(main);
}
