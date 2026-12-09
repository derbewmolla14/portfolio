export default function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`max-w-2xl ${light ? "text-white" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-4 max-w-xl leading-7 ${
            light ? "text-white/65" : "text-copy"
          }`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}

