const rgb = (c: string): number[] => {
  const s = c.trim();
  if (s.startsWith('#')) {
    const h = s.length === 4 ? '#' + [...s.slice(1)].map(x => x + x).join('') : s; // minified CSS may use #fff
    return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  }
  return (s.match(/\d+(\.\d+)?/g) || ['0', '0', '0']).slice(0, 3).map(Number);
};
const lum = (c: string) => {
  const [r, g, b] = rgb(c).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
