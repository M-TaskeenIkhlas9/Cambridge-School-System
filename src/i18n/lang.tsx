import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Lang = 'en' | 'ur';

/** A piece of content in both languages. Every visible string on the site uses this. */
export type Bi<T = string> = { en: T; ur: T };

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Pick the current language's version. */
  t: <T>(b: Bi<T>) => T;
};

const Ctx = createContext<LangCtx>({ lang: 'en', setLang: () => {}, t: (b) => b.en });

const STORAGE_KEY = 'cambridge-lang';
const URDU_FONT = 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400..700&display=swap';

/** ?lang=ur in a shared link wins, then the visitor's last choice, then English. */
function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'ur' || fromUrl === 'en') return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ur' || saved === 'en') return saved;
  } catch { /* storage blocked: fall back to English */ }
  return 'en';
}

/** The full Nastaliq font is only downloaded once someone switches to Urdu. */
function loadUrduFont() {
  if (document.getElementById('urdu-font')) return;
  // The small motto-only subset would shadow the full font, so swap it out.
  document.getElementById('urdu-motto-font')?.remove();
  const link = Object.assign(document.createElement('link'), { id: 'urdu-font', rel: 'stylesheet', href: URDU_FONT });
  document.head.appendChild(link);
}

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ur' ? 'rtl' : 'ltr';
    if (lang === 'ur') loadUrduFont();
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const t = useCallback(<T,>(b: Bi<T>) => b[lang], [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useLang = () => useContext(Ctx);

/** Text with one highlighted phrase: [before, highlighted, after]. */
export type Marked = [string, string, string];

export const MarkedText: React.FC<{ parts: Marked; markClass?: string }> = ({ parts, markClass = 'mark is-in' }) => (
  <>{parts[0]}<span className={markClass}>{parts[1]}</span>{parts[2]}</>
);
