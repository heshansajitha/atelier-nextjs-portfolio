export function SectionTag({ index, label }: { index: string; label: string }) {
  return (
    <p className="eyebrow m-0 mb-5 flex items-center gap-4">
      <span>{index}</span>
      <span>{label}</span>
      <span className="h-px flex-1 bg-current opacity-30" aria-hidden="true" />
    </p>
  );
}
