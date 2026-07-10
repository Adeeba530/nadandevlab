export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = true,
}) {
  return (
    <div
      className={`mb-10 sm:mb-14 max-w-2xl px-2 sm:px-0 ${
        center ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-gold-500/30 bg-gold-500/10 px-3 sm:px-4 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-gold-400">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}