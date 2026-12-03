import { useEffect } from 'react';
import './Depth3D.css';

/**
 * The site's 3D layer, with no 3D library:
 *  - cards tilt toward the mouse in perspective, with a soft glare that follows it
 *  - the home hero splits into depth layers that drift as the mouse moves
 * Mouse only (touch screens keep the page still), and off for reduced motion.
 */
const TILT = [
  '.promise', '.value', '.fac', '.tile', '.mv__card', '.cert', '.tt', '.role',
  '.parents__link', '.way', '.faq__item', '.stages__panel', '.step', '.letter', '.note',
].join(',');

const MAX = 9; // degrees

const Depth3D: React.FC = () => {
  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || calm) return;

    let current: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const release = (el: HTMLElement) => {
      el.classList.remove('is-tilting');
      el.style.transform = '';
    };

    const update = () => {
      frame = 0;
      const e = last;
      if (!e) return;

      // card tilt
      const el = (e.target as Element | null)?.closest?.(TILT) as HTMLElement | null;
      if (el !== current) {
        if (current) release(current);
        current = el;
        if (el && !el.querySelector(':scope > .glare')) {
          const g = document.createElement('span');
          g.className = 'glare';
          g.setAttribute('aria-hidden', 'true');
          el.appendChild(g);
        }
      }
      if (el) {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        // big cards tilt less, so text stays easy to read
        const k = Math.min(1, 360 / Math.max(r.width, r.height));
        el.classList.add('is-tilting');
        el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * MAX * 2 * k).toFixed(2)}deg) rotateY(${((x - 0.5) * MAX * 2 * k).toFixed(2)}deg) translateY(-4px)`;
        el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
      }

      // hero depth: -1..1 from the centre of the hero
      const hero = document.querySelector<HTMLElement>('.hero');
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (e.clientY >= r.top && e.clientY <= r.bottom) {
          hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => { if (current) { release(current); current = null; } };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      cancelAnimationFrame(frame);
      onLeave();
    };
  }, []);

  return null;
};

export default Depth3D;
