/**
 * Accessibility audit for the Codea site (see TESTING.md). Not part of the website.
 *
 * How to run: build the site, start `npx astro preview`, open the preview in a Chromium browser, paste this file
 * into the DevTools console, then run:  await runAudit()  (all pages)  or  await runAudit(['/contact/']).
 * It loads each page in a hidden 1280px iframe and checks: html lang, title, one <main>, one <h1>, heading order,
 * skip link, img alt, accessible names for links/buttons/tabs, form labels, duplicate ids, ARIA references,
 * focusable elements inside aria-hidden, positive tabindex, and WCAG AA text contrast (4.5:1, or 3:1 for large text).
 * Text over photos is counted but not scored; check it from screenshots (TESTING.md).
 */
function auditPage(d, w) {
  const out = [];
  const add = (rule, el, extra = '') => out.push({ rule, el: el ? el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '') : '', extra });
  const vis = (el) => { const s = w.getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const hidden = (el) => !!el.closest('[aria-hidden="true"],[hidden]');
  if (!d.documentElement.lang) add('html lang missing');
  if (!d.title.trim()) add('title missing');
  if (d.querySelectorAll('main').length !== 1) add('main landmark count', null, d.querySelectorAll('main').length);
  const h1s = [...d.querySelectorAll('h1')].filter((h) => !hidden(h)); if (h1s.length !== 1) add('h1 count', null, h1s.length);
  let prev = 0;
  [...d.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)')].filter((h) => !hidden(h)).forEach((h) => { const l = +h.tagName[1]; if (prev && l > prev + 1) add('heading level skipped', h, `h${prev}→h${l}`); prev = l; });
  if (!d.querySelector('a.skip-link, a[href="#main"]')) add('no skip link');
  d.querySelectorAll('img').forEach((img) => { if (!img.hasAttribute('alt')) add('img without alt', img, img.getAttribute('src')); });
  const name = (el) => {
    const al = el.getAttribute('aria-label'); if (al && al.trim()) return al.trim();
    const lb = el.getAttribute('aria-labelledby'); if (lb) return lb.split(/\s+/).map((id) => d.getElementById(id)?.textContent || '').join(' ').trim();
    let t = '';
    el.childNodes.forEach((n) => { if (n.nodeType === 3) t += n.textContent; else if (n.nodeType === 1 && !n.matches('[aria-hidden="true"]')) t += n.tagName === 'IMG' ? n.alt || '' : name(n); });
    return t.trim() || (el.getAttribute('title') || '').trim();
  };
  d.querySelectorAll('a[href], button, [role="button"], [role="tab"]').forEach((el) => { if (!hidden(el) && vis(el) && !name(el)) add('control without accessible name', el); });
  d.querySelectorAll('input:not([type="hidden"]), select, textarea').forEach((el) => { const lab = (el.id && d.querySelector(`label[for="${CSS.escape(el.id)}"]`)) || el.closest('label'); if (!lab && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')) add('form field without label', el, el.name); });
  const ids = {}; d.querySelectorAll('[id]').forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; });
  Object.entries(ids).filter(([, v]) => v > 1).forEach(([k]) => add('duplicate id', null, k));
  d.querySelectorAll('[aria-labelledby],[aria-controls],[aria-describedby]').forEach((el) => ['aria-labelledby', 'aria-controls', 'aria-describedby'].forEach((a) => (el.getAttribute(a) || '').split(/\s+/).filter(Boolean).forEach((id) => { if (!d.getElementById(id)) add('aria reference to missing id', el, `${a}=${id}`); })));
  d.querySelectorAll('[aria-hidden="true"]').forEach((h) => { const f = h.querySelector('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])'); if (f && vis(f)) add('focusable inside aria-hidden', f); });
  d.querySelectorAll('[tabindex]').forEach((e) => { if (+e.getAttribute('tabindex') > 0) add('positive tabindex', e); });
  // contrast
  const parse = (c) => { let m = c.match(/rgba?\(([^)]+)\)/); if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] ?? 1]; } m = c.match(/color\(srgb ([^)]+)\)/); if (m) { const p = m[1].split(/[ /]+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] ?? 1]; } return null; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, bot) => [0, 1, 2].map((i) => top[i] * top[3] + bot[i] * (1 - top[3])).concat(1);
  let checked = 0, overImage = 0;
  const els = new Set(); const walker = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = walker.nextNode())) if (n.textContent.trim().length > 1 && n.parentElement) els.add(n.parentElement);
  els.forEach((el) => {
    if (!vis(el) || hidden(el) || el.closest('.sr-only, script, style, noscript')) return;
    const s = w.getComputedStyle(el); const fg = parse(s.color); if (!fg) return;
    const layers = []; let cur = el, img = false;
    while (cur && cur.nodeType === 1) {
      const cs = w.getComputedStyle(cur);
      if (cs.backgroundImage !== 'none' || [...(cur.parentElement?.children || [])].some((c) => c !== cur && c.matches('img.wf-bg, img.oc-photo, img.cd-hero-img, picture, video'))) { img = true; break; }
      const b = parse(cs.backgroundColor); if (b && b[3] > 0) { layers.push(b); if (b[3] >= 1) break; }
      cur = cur.parentElement;
    }
    if (img) { overImage++; return; }
    let bg = [255, 255, 255, 1]; for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    const f2 = fg[3] < 1 ? blend(fg, bg) : fg;
    const ratio = (Math.max(lum(f2), lum(bg)) + 0.05) / (Math.min(lum(f2), lum(bg)) + 0.05);
    const size = parseFloat(s.fontSize), large = size >= 24 || (+s.fontWeight >= 700 && size >= 18.66);
    checked++;
    if (ratio < (large ? 3 : 4.5)) add('low contrast', el, `${ratio.toFixed(2)}:1 "${el.textContent.trim().slice(0, 40)}"`);
  });
  return { issues: out, textChecked: checked, overImage };
}

async function runAudit(urls) {
  if (!urls) {
    const xml = await (await fetch('/sitemap-0.xml')).text();
    urls = [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]).concat('/this-page-does-not-exist/');
  }
  const results = {};
  for (const u of urls) {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:0;top:0;width:1280px;height:900px;visibility:hidden';
    f.src = u; document.body.appendChild(f);
    await new Promise((r) => (f.onload = r)); await new Promise((r) => setTimeout(r, 250));
    try { results[u] = auditPage(f.contentDocument, f.contentWindow); } catch (e) { results[u] = { error: String(e) }; }
    f.remove();
  }
  const issues = Object.entries(results).flatMap(([u, r]) => (r.issues || []).map((i) => ({ page: u, ...i })));
  console.table(issues);
  return { pages: urls.length, textChecked: Object.values(results).reduce((a, r) => a + (r.textChecked || 0), 0), issues };
}
