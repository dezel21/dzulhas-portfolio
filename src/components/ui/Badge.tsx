type Variant = 'default' | 'accent' | 'status' | 'muted' | 'warn';

const styles: Record<Variant, string> = {
  default: 'border-line bg-surface text-fg',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  status: 'border-status/40 bg-status/10 text-fg',
  muted: 'border-line bg-subtle text-muted',
  warn: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
};

export default function Badge({
  children,
  variant = 'default',
  mono = true
}: {
  children: React.ReactNode;
  variant?: Variant;
  mono?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs leading-5 ${mono ? 'font-mono' : ''} ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
