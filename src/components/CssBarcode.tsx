export function CssBarcode({ compact = false }: { compact?: boolean }) {
  // Deterministic barcode pattern for crisp rendering in both DOM & html-to-image
  const bars = [
    2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2,
    1, 3, 1, 2, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1,
  ];
  return (
    <div
      className="flex items-stretch justify-center gap-[2px] w-full overflow-hidden"
      style={{ height: compact ? 22 : 38 }}
      aria-hidden="true"
    >
      {bars.map((w, i) => (
        <span
          key={i}
          style={{
            width: compact ? `${w * 1.1}px` : `${w * 1.5}px`,
            backgroundColor: i % 2 === 0 ? '#111111' : 'transparent',
            display: 'block',
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}
