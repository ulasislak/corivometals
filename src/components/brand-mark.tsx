export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-950 ${className}`}
      aria-hidden="true"
    >
      <span className="text-sm font-bold leading-none">C</span>
    </span>
  );
}
