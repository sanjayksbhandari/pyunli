type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
};

export default function SectionTitle({ eyebrow, title, description, center = false }: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : "text-left"}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#866f33]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 font-heading text-3xl leading-tight text-[#5d4b1f] sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 max-w-3xl text-[#7b6a3d]">{description}</p> : null}
    </div>
  );
}
