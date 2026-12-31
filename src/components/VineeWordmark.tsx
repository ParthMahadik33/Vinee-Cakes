export function VineeWordmark() {
  return (
    <div className="inline-flex items-baseline gap-2 select-none" aria-label="Vini Cakes">
      <span
        className="text-xl sm:text-2xl font-bold tracking-[-0.02em]"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--theme-text)',
        }}
      >
        Vini
      </span>
      <span
        className="caption-3 opacity-80"
        style={{ color: 'var(--theme-text)' }}
      >
        Cakes
      </span>
    </div>
  );
}
