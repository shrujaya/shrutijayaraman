import { useCallback, useEffect, useRef, useState } from 'react';

const prefersReduced = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () =>
  !window.matchMedia || window.matchMedia('(pointer: fine)').matches;

/** Cards lift toward the cursor on hover. */
export function useTilt() {
  useEffect(() => {
    if (prefersReduced() || !finePointer()) return undefined;
    const cleanups = Array.from(document.querySelectorAll('.tilt')).map((card) => {
      const apply = (px, py) => {
        const ry = -px * 13;
        const rx = py * 11;
        card.style.transform = `perspective(1000px) translateZ(14px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      };
      const at = (e) => {
        const r = card.getBoundingClientRect();
        apply((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('pointerenter', at);
      card.addEventListener('pointermove', at);
      card.addEventListener('pointerleave', leave);
      return () => {
        card.removeEventListener('pointerenter', at);
        card.removeEventListener('pointermove', at);
        card.removeEventListener('pointerleave', leave);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
}

/** Blobs that trail the cursor with staggered easing, coloured by panel. */
export function useCursorGlow() {
  useEffect(() => {
    const el = document.getElementById('cursor-glow');
    if (!el || prefersReduced() || !finePointer()) return undefined;

    const blobs = Array.from(el.querySelectorAll('.glow-blob')).map((node, i) => ({
      node,
      ease: [0.085, 0.055, 0.032, 0.018][i] || 0.03,
      wob: [16, 26, 38, 20][i] || 20,
      speed: [0.00042, 0.00031, 0.00023, 0.00017][i] || 0.0003,
      phase: i * 1.9,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    }));

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let raf = null;
    let idle = 0;

    const tick = (t) => {
      let moving = false;
      blobs.forEach((b) => {
        b.x += (tx - b.x) * b.ease;
        b.y += (ty - b.y) * b.ease;
        const dx = Math.sin(t * b.speed + b.phase) * b.wob;
        const dy = Math.cos(t * b.speed * 1.37 + b.phase * 1.4) * b.wob;
        b.node.style.translate = `${(b.x + dx).toFixed(1)}px ${(b.y + dy).toFixed(1)}px`;
        if (Math.abs(tx - b.x) > 0.4 || Math.abs(ty - b.y) > 0.4) moving = true;
      });
      idle = moving ? 0 : idle + 1;
      raf = idle < 90 ? requestAnimationFrame(tick) : null;
    };

    // Tag the glow with the panel under the cursor; CSS picks its colour.
    let panel = '';
    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY; idle = 0;
      el.classList.add('is-active');
      const section = e.target instanceof Element ? e.target.closest('main section') : null;
      const next = section ? section.id : '';
      if (next !== panel) {
        panel = next;
        if (panel) el.dataset.panel = panel; else delete el.dataset.panel;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { el.classList.remove('is-active'); };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

/**
 * Panels slide in from alternating sides as they enter the viewport, and slide
 * back out the same side when they leave it — so scrolling up rewinds the
 * entrance instead of snapping the panel away.
 */
export function useReveal() {
  useEffect(() => {
    const panels = Array.from(document.querySelectorAll('main section'));
    if (prefersReduced() || !('IntersectionObserver' in window)) return undefined;

    const ease = 'cubic-bezier(.19,.72,.28,1)';
    const resting = new WeakMap();

    panels.forEach((el, i) => {
      const dir = i % 2 === 0 ? -1 : 1;
      resting.set(el, `translateX(${dir * 62}px)`);
      el.style.opacity = '0';
      el.style.transform = resting.get(el);
      el.style.transition = `opacity 720ms ${ease}, transform 860ms ${ease}, background 220ms ease`;
      el.style.willChange = 'opacity, transform';
    });

    // No unobserve: each panel keeps reacting every time it crosses the edge.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'none';
        } else {
          el.style.opacity = '0';
          el.style.transform = resting.get(el);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -14% 0px' });

    panels.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const SCROLL_KEYS = new Set([
  'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ',
]);

/**
 * Tracks which section is current and drives the progress bar.
 *
 * Returns `{ active, pin }`. A section normally becomes active once its top
 * reaches the activation line just under the header. The last panels are
 * short enough that the page runs out of room before they get there, so near
 * the bottom the line slides down the viewport to let them take their turn.
 *
 * That still can't separate two panels that both end up on screen at the very
 * bottom, so clicking a nav item calls `pin(id)`: that item stays active until
 * the user takes over scrolling themselves.
 */
export function useScrollSpy(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);
  const raf = useRef(null);
  const pinned = useRef(null);

  const pin = useCallback((id) => {
    pinned.current = id;
    setActive(id);
  }, []);

  useEffect(() => {
    const HEADER_LINE = 140;

    const onScroll = () => {
      if (raf.current) return;
      raf.current = requestAnimationFrame(() => {
        raf.current = null;
        const top = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (!pinned.current) {
          const sweep = window.innerHeight - HEADER_LINE;
          const t = max > 0 ? Math.min(1, Math.max(0, 1 - (max - top) / sweep)) : 0;
          const line = top + HEADER_LINE + t * sweep;
          let current = sectionIds[0];
          sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top + top <= line) current = id;
          });
          setActive(current);
        }

        const bar = document.getElementById('scroll-progress');
        if (bar) bar.style.width = `${max > 0 ? Math.min(100, (top / max) * 100) : 0}%`;
      });
    };

    // Any of these means the user is scrolling by hand, so the clicked item
    // no longer gets to hold the highlight.
    const release = () => { pinned.current = null; };
    const onKey = (e) => { if (SCROLL_KEYS.has(e.key)) release(); };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('mousedown', release);
    window.addEventListener('keydown', onKey);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('mousedown', release);
      window.removeEventListener('keydown', onKey);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = null;
    };
  }, [sectionIds]);

  return { active, pin };
}

/** Scrambles the résumé button's label between two strings. */
export function useGlitchLabel(idleText) {
  const ref = useRef(null);
  const raf = useRef(null);

  const glitchTo = (target) => {
    const el = ref.current;
    if (!el) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    const noise = '·:-—/|()<>+×';
    const from = el.textContent;
    const len = Math.max(from.length, target.length);
    const dur = 440;
    const start = performance.now();
    const ease = (t) => 1 - (1 - t) ** 3;
    const frame = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const settled = ease(t) * len;
      let out = '';
      for (let i = 0; i < len; i += 1) {
        if (i + 0.6 < settled) out += target[i] || '';
        else if (i - 1.5 > settled) out += from[i] || '';
        else out += noise[Math.floor(Math.random() * noise.length)];
      }
      el.textContent = out;
      if (t < 1) {
        raf.current = requestAnimationFrame(frame);
      } else {
        raf.current = null;
        el.textContent = target;
      }
    };
    raf.current = requestAnimationFrame(frame);
  };

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  return { ref, glitchTo, reset: () => glitchTo(idleText) };
}

/**
 * Images that aren't visible at first (the wink frame, the photo on the back
 * of the flip card) wait until the page has loaded and the browser is idle,
 * so they don't compete with what's on screen. Returns [ready, loadNow]:
 * call loadNow when someone is about to need them (hover, focus, click).
 */
export function useDeferredImages() {
  const [ready, setReady] = useState(false);
  const loadNow = useCallback(() => setReady(true), []);
  useEffect(() => {
    let idle;
    let timer;
    const schedule = () => {
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(loadNow, { timeout: 2000 });
      else timer = window.setTimeout(loadNow, 200);
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
    return () => {
      window.removeEventListener('load', schedule);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [loadNow]);
  return [ready, loadNow];
}
