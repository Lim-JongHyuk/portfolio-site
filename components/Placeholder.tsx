type PlaceholderProps = {
  label?: string;
  className?: string;
  aspect?: string;
};

export default function Placeholder({
  label = "Image",
  className = "",
  aspect = "aspect-[4/3]",
}: PlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center bg-neutral-200 text-neutral-400 text-xs uppercase tracking-wide dark:bg-neutral-800 dark:text-neutral-500 ${aspect} ${className}`}
    >
      {label}
    </div>
  );
}
