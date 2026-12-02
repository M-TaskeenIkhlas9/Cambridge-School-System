/**
 * A small burst of gold stars and paper bits from an element, like a teacher's
 * "well done" stickers. Pure DOM + CSS, cleans itself up, and does nothing for
 * visitors who prefer reduced motion.
 */
const COLORS = ['#e2a928', '#f0b93a', '#d9493b', '#4f6fb0', '#2f8f5b'];

export function celebrate(from: Element | null, count = 18) {
  if (!from || typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const r = from.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'burst';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.left = `${r.left + r.width / 2}px`;
  layer.style.top = `${r.top + r.height / 2}px`;

  for (let i = 0; i < count; i++) {
    const bit = document.createElement('span');
    const star = i % 3 !== 2;
    bit.className = star ? 'burst__star' : 'burst__bit';
    if (star) bit.textContent = '★';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 70 + Math.random() * 90;
    bit.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
    bit.style.setProperty('--y', `${Math.sin(angle) * dist - 30}px`);
    bit.style.setProperty('--r', `${(Math.random() - 0.5) * 540}deg`);
    bit.style.setProperty('--c', COLORS[i % COLORS.length]);
    bit.style.setProperty('--s', `${0.7 + Math.random() * 0.7}`);
    bit.style.animationDelay = `${Math.random() * 80}ms`;
    layer.appendChild(bit);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1400);
}
