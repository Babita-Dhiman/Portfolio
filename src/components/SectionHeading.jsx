export default function SectionHeading({ number, label, title, children }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[.18em] text-amber-400 sm:text-sm sm:tracking-[.2em]">
        {number} — {label}
      </p>
      <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-white sm:mt-3 sm:text-3xl md:text-4xl">{title}</h2>
      {children}
    </div>
  );
}
