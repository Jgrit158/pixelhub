/** Slova pro GSAP split reveal — každé slovo má data-split-word */
export function SplitHeadingWords({ text }: { text: string }) {
  const words = text.trim().split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="mr-[0.28em] inline-block overflow-hidden last:mr-0">
          <span data-split-word className="inline-block will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </>
  );
}
