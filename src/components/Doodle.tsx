import React from 'react';
import { useInView } from './Reveal';
import './Doodle.css';

export type DoodleName = 'star' | 'atom' | 'aplus' | 'rocket' | 'bulb' | 'swirl' | 'heart' | 'sparkle' | 'arrow' | 'crown';

// Each doodle is a list of strokes so they draw one after another, like a pen.
const STROKES: Record<DoodleName, string[]> = {
  star: ['M24 4 29 18H44L32 27 37 42 24 33 11 42 16 27 4 18H19Z'],
  atom: [
    'M4 24a20 8 0 1 0 40 0a20 8 0 1 0-40 0',
    'M14 6.7a20 8 60 1 0 20 34.6a20 8 60 1 0-20-34.6',
    'M34 6.7a20 8-60 1 0-20 34.6a20 8-60 1 0 20-34.6',
    'M21.5 24a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
  ],
  aplus: ['M5 42 15 8l10 34', 'M9 30h12', 'M36 16v18', 'M27 25h18'],
  rocket: [
    'M24 4c8 6 10 18 6 30H18C14 22 16 10 24 4Z',
    'M21 18a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    'M18 28l-7 9 8-2M30 28l7 9-8-2',
    'M21 38c1 3 2 6 3 8 1-2 2-5 3-8',
  ],
  bulb: [
    'M18 32c-5-3-7-8-6-13a12 12 0 0 1 24 0c1 5-1 10-6 13v4H18Z',
    'M19 40h10M21 44h6',
    'M24 1v3M7 8l2.5 2.5M41 8l-2.5 2.5',
  ],
  swirl: ['M3 34c8-22 18 6 28-10S16 10 22 20s16 8 23-6'],
  heart: ['M24 41S6 30 6 18a9 9 0 0 1 18-4 9 9 0 0 1 18 4c0 12-18 23-18 23Z'],
  sparkle: ['M24 3c1 12 5 17 18 21-13 3-17 8-18 21-1-13-5-18-18-21 13-4 17-9 18-21Z', 'M41 3v8M37 7h8'],
  arrow: ['M4 8c14 0 30 6 34 30', 'M30 32l8 7 4-10'],
  crown: ['M5 38 8 14l9 11 7-17 7 17 9-11 3 24Z', 'M8 44h32'],
};

type Props = {
  name: DoodleName;
  className?: string;
  color?: 'ink' | 'gold' | 'red' | 'leaf';
  float?: boolean;
  style?: React.CSSProperties;
};

/** A small hand-drawn sketch that draws itself in when scrolled into view. */
const Doodle: React.FC<Props> = ({ name, className = '', color = 'ink', float = true, style }) => {
  const { ref, inView } = useInView<SVGSVGElement>(0.4);
  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      className={`doodle doodle--${color} ${float ? 'doodle--float' : ''} ${inView ? 'is-in' : ''} ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      {STROKES[name].map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ '--s': i } as React.CSSProperties} />
      ))}
    </svg>
  );
};

export default Doodle;
