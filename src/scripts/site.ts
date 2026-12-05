/**
 * Small progressive-enhancement layer. Everything works without it;
 * it adds menus, tabs, live office clocks, counters and form validation.
 */
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header: scrolled state + mega menus ---------- */
function header() {
  const hdr = $('[data-header]');
  if (!hdr) return;
  const scrim = $('[data-mega-scrim]');
  const onScroll = () => hdr.toggleAttribute('data-scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  let open: string | null = null;
  let timer: number | undefined;
  const set = (id: string | null) => {
    open = id;
    $$('[data-menu]', hdr).forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.menu === id)));
    $$('[data-mega]', hdr).forEach((m) => m.toggleAttribute('data-open', m.dataset.mega === id));
    scrim?.toggleAttribute('data-open', !!id);
    document.documentElement.style.setProperty('--hdr-bottom', `${hdr.getBoundingClientRect().bottom}px`);
  };
  const hover = matchMedia('(hover: hover)');
  $$('[data-menu]', hdr).forEach((b) => {
    b.addEventListener('click', () => set(open === b.dataset.menu ? null : b.dataset.menu!));
    b.addEventListener('mouseenter', () => { clearTimeout(timer); if (hover.matches) set(b.dataset.menu!); });
    b.addEventListener('mouseleave', () => { timer = window.setTimeout(() => set(null), 180); });
  });
  $$('[data-mega]', hdr).forEach((m) => {
    m.addEventListener('mouseenter', () => clearTimeout(timer));
    m.addEventListener('mouseleave', () => { timer = window.setTimeout(() => set(null), 180); });
  });
  scrim?.addEventListener('click', () => set(null));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) { const btn = $(`[data-menu="${open}"]`, hdr); set(null); btn?.focus(); }
  });
}

/* ---------- mobile drawer (native dialog) ---------- */
function drawer() {
  const d = $<HTMLDialogElement>('[data-drawer]');
  if (!d) return;
  $$('[data-drawer-open]').forEach((b) => b.addEventListener('click', () => d.showModal()));
  $$('[data-drawer-close]', d).forEach((b) => b.addEventListener('click', () => d.close()));
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  $$('a', d).forEach((a) => a.addEventListener('click', () => d.close()));
}

/* ---------- site search (native dialog, Ctrl/Cmd+K) ---------- */
function search() {
  const dlg = $<HTMLDialogElement>('[data-search]');
  const input = $<HTMLInputElement>('[data-search-input]');
  const list = $('[data-search-list]');
  const data: { t: string; d: string; g: string; href: string }[] = JSON.parse($('#search-index')?.textContent || '[]');
  if (!dlg || !input || !list) return;
  let active = 0;
  let shown = data;
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const render = () => {
    const q = input.value.trim().toLowerCase();
    shown = data.filter((i) => !q || `${i.t} ${i.d} ${i.g}`.toLowerCase().includes(q));
    if (!shown.length) { list.innerHTML = `<div class="search-empty">No results for “${esc(input.value)}”. Try “warehouse”, “VAPT” or “fleet”.</div>`; return; }
    active = Math.min(active, shown.length - 1);
    let last = '';
    list.innerHTML = shown.map((i, n) => {
      const head = i.g !== last ? `<div class="search-group">${(last = i.g)}</div>` : '';
      return `${head}<a class="search-item" role="option" href="${i.href}" aria-selected="${n === active}"><b>${esc(i.t)}</b><span>${esc(i.d)}</span></a>`;
    }).join('');
  };
  const open = () => { input.value = ''; active = 0; render(); dlg.showModal(); input.focus(); };
  $$('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  $('[data-search-close]', dlg)?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  input.addEventListener('input', () => { active = 0; render(); });
  addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); }
    if (!dlg.open) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); active = (active + (e.key === 'ArrowDown' ? 1 : shown.length - 1)) % shown.length; render(); }
    if (e.key === 'Enter' && shown[active]) location.href = shown[active].href;
  });
}

/* ---------- tabs (ARIA tabs pattern, optional autoplay) ---------- */
function tabs() {
  $$('[data-tabs]').forEach((root) => {
    const own = <T extends HTMLElement>(sel: string) => $$<T>(sel, root).filter((el) => el.closest('[data-tabs]') === root);
    const tabs = own('[data-tab]');
    const panels = own('[data-panel]');
    let timer: number | undefined;
    const select = (id: string, focus = false) => {
      tabs.forEach((t) => { const on = t.dataset.tab === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      panels.forEach((p) => (p.hidden = p.dataset.panel !== id));
    };
    const stop = () => { clearInterval(timer); timer = undefined; root.removeAttribute('data-playing'); };
    tabs.forEach((t, i) => {
      t.setAttribute('role', 'tab');
      t.addEventListener('click', () => { stop(); root.dataset.stopped = ''; select(t.dataset.tab!); });
      t.addEventListener('keydown', (e) => {
        const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'];
        if (!keys.includes(e.key)) return;
        e.preventDefault(); stop(); root.dataset.stopped = '';
        const fwd = e.key === 'ArrowRight' || e.key === 'ArrowDown';
        select(tabs[(i + (fwd ? 1 : tabs.length - 1)) % tabs.length].dataset.tab!, true);
      });
    });
    panels.forEach((p) => p.setAttribute('role', 'tabpanel'));
    // "Next step" buttons inside a panel: select that tab and stop autoplay
    own<HTMLButtonElement>('[data-tab-go]').forEach((b) => b.addEventListener('click', () => {
      stop(); root.dataset.stopped = ''; select(b.dataset.tabGo!, true);
    }));
    select((tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0]).dataset.tab!);

    const ms = Number(root.dataset.autoplay);
    if (!ms || reduceMotion()) return;
    root.style.setProperty('--autoplay', `${ms}ms`);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer && !('stopped' in root.dataset)) {
        root.setAttribute('data-playing', '');
        timer = window.setInterval(() => {
          const cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
          select(tabs[(cur + 1) % tabs.length].dataset.tab!);
        }, ms);
      } else if (!e.isIntersecting) stop();
    }, { threshold: 0.35 }).observe(root);
    root.addEventListener('focusin', () => { stop(); root.dataset.stopped = ''; });
  });
}

/* ---------- live office clocks ---------- */
function clocks() {
  const els = $$('[data-tz]');
  if (!els.length) return;
  const tick = () => els.forEach((el) => {
    const tz = el.dataset.tz!;
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(now);
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(now);
    const wd = parts.find((p) => p.type === 'weekday')!.value;
    const hr = Number(parts.find((p) => p.type === 'hour')!.value);
    const open = !['Sat', 'Sun'].includes(wd) && hr >= 9 && hr < 18;
    const t = $('[data-time]', el); if (t) t.textContent = time;
    const s = $('[data-state]', el);
    if (s) { s.textContent = open ? 'Open now' : 'Closed now'; s.toggleAttribute('data-open', open); }
  });
  tick();
  setInterval(tick, 30_000);
}

/* ---------- counters (final value is in the HTML; JS only animates it) ---------- */
function counters() {
  if (reduceMotion()) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target as HTMLElement;
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  $$('[data-count]').forEach((el) => io.observe(el));
}

/* ---------- forms: inline validation, then submit ---------- */
function forms() {
  $$<HTMLFormElement>('form[data-validate]').forEach((form) => {
    form.noValidate = true;
    const fields = $$('.field', form).filter((f) => $<HTMLInputElement>('input, select, textarea', f)?.required);
    // Link each error message to its input so screen readers read it out with the field.
    fields.forEach((f) => {
      const input = $<HTMLInputElement>('input, select, textarea', f)!;
      const err = $('.err', f);
      if (!err) return;
      err.id ||= `${input.id || input.name}-err`;
      input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), err.id].filter(Boolean).join(' '));
    });
    const check = (f: HTMLElement) => {
      const input = $<HTMLInputElement>('input, select, textarea', f)!;
      const ok = input.checkValidity() && input.value.trim() !== '';
      f.toggleAttribute('data-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    // listen on the field so radio groups re-check whichever option is picked
    fields.forEach((f) => ['input', 'change'].forEach((ev) => f.addEventListener(ev, () => f.hasAttribute('data-invalid') && check(f))));
    form.addEventListener('submit', (e) => {
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { e.preventDefault(); $<HTMLInputElement>('input, select, textarea', bad[0])!.focus(); return; }
      // TODO: wire to the server-side handler once Codea confirms the hosting stack.
      e.preventDefault();
      const done = $('[data-form-success]', form.parentElement!);
      form.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    });
  });
}

/* ---------- case studies: industry + service filters (all cards show without JS) ---------- */
function caseFilter() {
  const root = $('[data-case-filter]');
  if (!root) return;
  const btns = $$<HTMLButtonElement>('[data-group]', root);
  const cards = $$('[data-industry]', root);
  const status = $('[data-case-status]', root)!;
  const empty = $('[data-case-empty]', root)!;
  const state: Record<string, string> = { industry: '', services: '' };
  const apply = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.industry || c.dataset.industry === state.industry) && (!state.services || c.dataset.services!.split(' ').includes(state.services));
      c.hidden = !ok;
      if (ok) shown++;
    });
    btns.forEach((b) => b.setAttribute('aria-pressed', String(state[b.dataset.group!] === b.dataset.value)));
    empty.hidden = shown > 0;
    status.textContent = shown === cards.length ? `Showing all ${shown} case studies` : `Showing ${shown} of ${cards.length} case studies`;
  };
  btns.forEach((b) => b.addEventListener('click', () => { state[b.dataset.group!] = b.dataset.value!; apply(); }));
  $('[data-case-reset]', root)?.addEventListener('click', () => { state.industry = ''; state.services = ''; apply(); });
}

/* ---------- full-screen scroll story (services/ScrollStory.astro) ---------- */
// Sets .is-on on the current chapter's parts and .is-past on earlier ones, plus two variables the CSS animates with:
// --progress (0–1 through the whole story) and --cp (0–1 through the current chapter: word fill, line, zoom).
function scrollStory() {
  $$('[data-story]').forEach((root) => {
    const track = $('.sv-story-track', root);
    if (!track) return;
    const n = Number(getComputedStyle(root).getPropertyValue('--n')) || 1;
    const parts = $$<HTMLElement>('[data-i]', root);
    const buttons = $$<HTMLElement>('[data-story-go]', root);
    let raf = 0;
    let current = -1;
    const update = () => {
      raf = 0;
      const r = track.getBoundingClientRect();
      const scrollable = r.height - innerHeight; // how far the stage stays pinned
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, scrollable)));
      const i = Math.min(n - 1, Math.floor(p * n));
      // chapter progress, eased so the words finish filling a little before the chapter ends
      const cp = Math.min(1, (p * n - i) / 0.8);
      if (i !== current) {
        current = i;
        parts.forEach((el) => {
          const k = Number(el.dataset.i);
          el.classList.toggle('is-on', k === i);
          el.classList.toggle('is-past', k < i);
        });
        buttons.forEach((b) => (b.dataset.storyGo === String(i) ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
      }
      root.style.setProperty('--progress', p.toFixed(4));
      root.style.setProperty('--cp', (reduceMotion() ? 1 : cp).toFixed(4));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    addEventListener('resize', update);
    root.classList.add('is-live'); // CSS only dims and fills once the script is running
    update();
    // a chapter title scrolls to the start of that chapter's stretch
    const go = (i: number, smooth = true) => {
      const top = track.getBoundingClientRect().top + scrollY;
      const scrollable = track.offsetHeight - innerHeight;
      window.scrollTo({ top: top + scrollable * ((i + 0.02) / n), behavior: smooth && !reduceMotion() ? 'smooth' : 'auto' });
    };
    buttons.forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.storyGo))));
    // keyboard users tabbing to a link in a chapter that isn't showing: bring that chapter on screen
    $$<HTMLElement>('.sv-story-copy', root).forEach((c) => c.addEventListener('focusin', () => {
      if (!c.classList.contains('is-on')) go(Number(c.dataset.i), false);
    }));
  });
}

/* ---------- blog index: filter articles by topic ---------- */
function postFilter() {
  const root = $('[data-post-filter]');
  if (!root) return;
  const btns = $$<HTMLButtonElement>('[data-tag-btn]', root);
  const items = $$('[data-tag]', root);
  const status = $('[data-post-status]', root);
  btns.forEach((b) => b.addEventListener('click', () => {
    const tag = b.dataset.tagBtn!;
    let shown = 0;
    items.forEach((i) => { i.hidden = !!tag && i.dataset.tag !== tag; if (!i.hidden) shown++; });
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (status) status.textContent = tag ? `Showing ${shown} ${tag} articles` : `Showing all ${shown} articles`;
  }));
}

/* ---------- blog post: highlight the "On this page" link for the section in view ---------- */
function tocSpy() {
  const links = $$<HTMLAnchorElement>('.bl-toc a');
  if (!links.length || !('IntersectionObserver' in window)) return;
  const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      byId.get(e.target.id)?.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  byId.forEach((_, id) => { const h = document.getElementById(id); if (h) io.observe(h); });
}

/* ---------- contact page: /contact/?topic=security preselects that topic ---------- */
function topicFromUrl() {
  const topic = new URLSearchParams(location.search).get('topic');
  if (!topic) return;
  const input = $<HTMLInputElement>(`input[name="topic"][value="${CSS.escape(topic)}"]`);
  if (input) input.checked = true;
}

/* ---------- "I run a…" filter: dims modules a business type doesn't use ---------- */
function roleFilter() {
  $$('[data-role-filter]').forEach((root) => {
    const btns = $$<HTMLButtonElement>('[data-role]', root);
    const items = $$('[data-for]', root);
    const status = $('[data-role-status]', root);
    btns.forEach((b) => b.addEventListener('click', () => {
      const role = b.dataset.role!;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let shown = 0;
      items.forEach((it) => {
        const on = !role || it.dataset.for!.split(' ').includes(role);
        it.toggleAttribute('data-dim', !on);
        if (on) shown++;
      });
      if (status) status.textContent = role ? `${shown} modules highlighted for ${b.textContent!.trim()}` : 'Showing all modules';
    }));
  });
}

/* ---------- sticky in-page nav: highlight the section in view ---------- */
function subnav() {
  const nav = $('[data-subnav]');
  if (!nav) return;
  const links = $$<HTMLAnchorElement>('a[href^="#"]', nav).filter((a) => a.getAttribute('href')!.length > 1 && !a.classList.contains('btn'));
  const map = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]));
  const visible = new Set<string>();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
    const current = [...map.keys()].find((id) => visible.has(id));
    links.forEach((a) => a.removeAttribute('aria-current'));
    if (current) {
      const a = map.get(current)!;
      a.setAttribute('aria-current', 'location');
      const ul = a.closest('ul')!; // on phones the link row scrolls sideways: keep the current one in view
      if (ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- carousels: homepage hero slideshow and testimonials ----------
 * Markup: [data-carousel] (optional data-interval in ms) containing [data-carousel-track], a horizontal
 * scroll-snap row of [data-slide] elements, plus optional [data-carousel-dots], [data-carousel-prev],
 * [data-carousel-next] and [data-carousel-toggle] (pause/play).
 * Without JavaScript the track is a swipeable row. With it, slides advance to the right on a timer and loop.
 * The timer stops while the pointer is over the carousel (or over its data-hover-pause targets), while keyboard
 * focus is inside, while the tab is hidden, after the optional pause button, and always when reduced motion is
 * on. The visible slide gets .is-active, which starts its CSS animations and plays its video (if it has one, never
 * with reduced motion); the others are inert so keyboard users only reach the visible slide's links.
 */
function carousels() {
  $$('[data-carousel]').forEach((root) => {
    const track = $('[data-carousel-track]', root)!;
    const slides = $$('[data-slide]', track);
    if (slides.length < 2) return;
    const interval = Number(root.dataset.interval) || 7000;
    root.style.setProperty('--cr-interval', `${interval}ms`);
    const toggle = $<HTMLButtonElement>('[data-carousel-toggle]', root);
    let index = 0;
    let timer = 0;
    let userPaused = reduceMotion();
    let hovering = false;
    let focused = false;

    const dots = slides.map((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cr-dot';
      b.setAttribute('aria-label', `Slide ${i + 1} of ${slides.length}: ${s.dataset.title ?? ''}`);
      b.addEventListener('click', () => go(i));
      $('[data-carousel-dots]', root)?.append(b);
      return b;
    });

    const paused = () => userPaused || hovering || focused || document.hidden;
    const schedule = () => {
      clearTimeout(timer);
      root.toggleAttribute('data-playing', !paused());
      root.toggleAttribute('data-paused', userPaused);
      if (toggle) toggle.setAttribute('aria-label', `${userPaused ? 'Play' : 'Pause'} ${toggle.dataset.what ?? 'slideshow'}`);
      if (!paused()) timer = window.setTimeout(() => go(index + 1), interval);
    };
    const activate = (i: number) => {
      index = i;
      slides.forEach((s, n) => {
        const on = n === i;
        s.classList.toggle('is-active', on); // adding the class (re)starts the slide's animations
        s.inert = !on;
        // a slide's video plays from the start while the slide is visible, then holds its last frame
        const video = $<HTMLVideoElement>('video[data-slide-video]', s);
        if (video) {
          if (on && !reduceMotion()) { video.currentTime = 0; video.play().catch(() => {}); }
          else video.pause();
        }
      });
      dots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
      schedule();
    };
    const go = (i: number) => {
      const smooth = reduceMotion() ? 'auto' : 'smooth';
      if (i >= slides.length || i < 0) {
        // loop: fade out, jump, fade in (instead of scrolling back through every slide)
        const target = i < 0 ? slides.length - 1 : 0;
        track.setAttribute('data-wrapping', '');
        window.setTimeout(() => {
          track.scrollTo({ left: slides[target].offsetLeft - track.offsetLeft, behavior: 'auto' });
          activate(target);
          track.removeAttribute('data-wrapping');
        }, reduceMotion() ? 0 : 300);
        return;
      }
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: smooth });
      activate(i);
    };

    // swiping or scrolling by hand also changes the slide
    let scrollEnd = 0;
    track.addEventListener('scroll', () => {
      clearTimeout(scrollEnd);
      scrollEnd = window.setTimeout(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== index && slides[i]) activate(i);
      }, 120);
    }, { passive: true });

    $('[data-carousel-prev]', root)?.addEventListener('click', () => go(index - 1));
    $('[data-carousel-next]', root)?.addEventListener('click', () => go(index + 1));
    toggle?.addEventListener('click', () => { userPaused = !userPaused; schedule(); });
    // hovering pauses: over the whole carousel, or only over data-hover-pause targets (the hero's buttons)
    const hoverZones = root.dataset.hoverPause ? $$(root.dataset.hoverPause, root) : [root];
    hoverZones.forEach((z) => {
      z.addEventListener('pointerenter', () => { hovering = true; schedule(); });
      z.addEventListener('pointerleave', () => { hovering = false; schedule(); });
    });
    root.addEventListener('focusin', () => { focused = true; schedule(); });
    root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget as Node)) { focused = false; schedule(); } });
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('resize', () => track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: 'auto' }));
    activate(0);
  });
}

header();
carousels();
roleFilter();
subnav();
drawer();
search();
tabs();
clocks();
counters();
topicFromUrl();
caseFilter();
postFilter();
tocSpy();
scrollStory();
forms();
