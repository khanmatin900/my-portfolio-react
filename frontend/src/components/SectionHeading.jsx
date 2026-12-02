export default function SectionHeading({ eyebrow, title, accent, children }) {
  return (
    <>
      <p className="mb-3 text-sm font-semibold tracking-[0.25em] text-cyan-400">{eyebrow}</p>
      <h2 className="text-4xl font-bold sm:text-5xl">
        {title} <span className="text-cyan-400">{accent}</span>
      </h2>
      {children && <p className="mt-5 max-w-2xl leading-8 text-gray-400">{children}</p>}
    </>
  );
}
