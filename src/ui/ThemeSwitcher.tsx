import { BASES, MODES, MOODS, useTheme, type Theme } from '../theme/theme';
function Group({ label, k, items }: { label: string; k: keyof Theme; items: readonly (readonly [string, string])[] }) {
  const { theme, set } = useTheme();
  return (
    <fieldset className="seg"><legend>{label}</legend>
      {items.map(([v, n]) => (
        <label key={v} className="seg-item"><input type="radio" name={'sw-' + k} value={v} checked={theme[k] === v} onChange={() => set(k, v)} /><span>{n}</span></label>
      ))}
    </fieldset>
  );
}
export function ThemeSwitcher() {
  return (
    <section className="switcher" aria-label="Style switcher">
      <Group label="Mood" k="mood" items={MOODS} />
      <Group label="Base color" k="base" items={BASES} />
      <Group label="Light or dark" k="mode" items={MODES} />
    </section>
  );
}
