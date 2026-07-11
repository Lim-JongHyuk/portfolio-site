type PhilosophyCardProps = {
  index: string;
  titleKo: string;
  titleEn: string;
  description: string;
};

export default function PhilosophyCard({
  index,
  titleKo,
  titleEn,
  description,
}: PhilosophyCardProps) {
  return (
    <div className="border-t border-line py-8">
      <span className="text-xs text-muted">{index}</span>
      <h3 className="mt-2 text-xl font-medium">
        {titleKo} : {titleEn}
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        {description}
      </p>
    </div>
  );
}
