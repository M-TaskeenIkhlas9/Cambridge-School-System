import React from 'react';

const Crest: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
    <path d="M32 2 60 10v24c0 18-12 30-28 36C16 64 4 52 4 34V10Z" fill="#14254a" />
    <path d="M32 8 54 14v20c0 14-9 24-22 29C19 58 10 48 10 34V14Z" fill="none" stroke="#e2a928" strokeWidth="2.5" />
    <path d="M20 22h24" stroke="#e2a928" strokeWidth="2" strokeLinecap="round" />
    <text x="32" y="48" textAnchor="middle" fontFamily="'Young Serif', Georgia, serif" fontSize="26" fill="#e2a928">C</text>
  </svg>
);

export default Crest;
