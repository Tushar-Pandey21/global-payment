export function FlagIcon({
  code,
  label,
  className = 'w-6 rounded-[4px]',
}: {
  code: string;
  label?: string;
  className?: string;
}) {
  return (
    <img
      src={`/flags/${code}.svg`}
      alt={label ? `Flag of ${label}` : ''}
      width={56}
      height={42}
      loading="lazy"
      className={`aspect-[4/3] shrink-0 object-cover ring-1 ring-ink/10 ${className}`}
    />
  );
}
