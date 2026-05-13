type MegaVariant = "dark-fill" | "dark-outline" | "light-fill" | "light-outline";

function variantClass(v: MegaVariant) {
  switch (v) {
    case "dark-fill":
      return "text-[#F5F0EB]";
    case "dark-outline":
      return "text-[#F5F0EB] ed-mega--outline";
    case "light-fill":
      return "text-[#0A0A0A]";
    case "light-outline":
      return "text-[#0A0A0A] ed-mega--outline";
    default:
      return "";
  }
}

/** Dvě slova mega nadpisu + společný ScrollTrigger reveal (data-ed-mega / data-ed-letter). */
export function MegaDual({
  left,
  right,
  leftVariant,
  rightVariant,
  className = "",
}: {
  left: string;
  right: string;
  leftVariant: MegaVariant;
  rightVariant: MegaVariant;
  className?: string;
}) {
  const renderWord = (word: string, variant: MegaVariant, keyPrefix: string) =>
    word.split("").map((ch, i) => (
      <span key={`${keyPrefix}-${i}`} className="inline-block overflow-hidden align-top">
        <span data-ed-letter className={`ed-mega inline-block ${variantClass(variant)}`}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      </span>
    ));

  return (
    <div className={`flex flex-wrap items-baseline gap-x-2 sm:gap-x-4 md:gap-x-6 ${className}`} data-ed-mega>
      {renderWord(left, leftVariant, "l")}
      {renderWord(right, rightVariant, "r")}
    </div>
  );
}

/** Jedno slovo (např. jen „PRICING“ outline). */
export function MegaSingle({ text, variant, className = "" }: { text: string; variant: MegaVariant; className?: string }) {
  return (
    <div className={className} data-ed-mega>
      {text.split("").map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-top">
          <span data-ed-letter className={`ed-mega inline-block ${variantClass(variant)}`}>
            {ch === " " ? "\u00a0" : ch}
          </span>
        </span>
      ))}
    </div>
  );
}
