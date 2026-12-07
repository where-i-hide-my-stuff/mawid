export function Avatar({ name }: { name: string }) {
  const ini = name.replace('Dr. ', '').split(' ').map(w => w[0]).slice(0, 2).join('');
  return (
    <svg className="avatar" viewBox="0 0 64 64" role="img" aria-label={`Placeholder portrait for ${name}`}>
      <circle cx="32" cy="32" r="32" fill="var(--accent)" /><text x="32" y="39" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--on-accent)" fontFamily="var(--font-body)">{ini}</text>
    </svg>
  );
}
