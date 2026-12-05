import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
export const MOODS = [['sky','Clear Sky'],['warm','Say It Plainly'],['calm','Quiet Hours'],['bold','Pick Your Way']] as const;
export const BASES = [['white','White'],['cream','Cream'],['mint','Mint'],['sky','Sky']] as const;
export const MODES = [['light','Light'],['dark','Dark']] as const;
export type Theme = { mood: string; base: string; mode: string };
const DEFAULT: Theme = { mood: 'sky', base: 'sky', mode: 'light' };
const Ctx = createContext<{ theme: Theme; set: (k: keyof Theme, v: string) => void }>({ theme: DEFAULT, set: () => {} });
export const useTheme = () => useContext(Ctx);
function read(): Theme {
  try { const t = JSON.parse(localStorage.getItem('mawid-theme') || '{}'); return { ...DEFAULT, ...t }; } catch { return DEFAULT; }
}
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(read);
  useLayoutEffect(() => { // runs before children's effects so they read the new tokens
    const r = document.documentElement;
    (['mood','base','mode'] as const).forEach(k => { r.dataset[k] = theme[k]; });
    try { localStorage.setItem('mawid-theme', JSON.stringify(theme)); } catch { /* storage blocked: site still works */ }
  }, [theme]);
  return <Ctx.Provider value={{ theme, set: (k, v) => setTheme(t => ({ ...t, [k]: v })) }}>{children}</Ctx.Provider>;
}
