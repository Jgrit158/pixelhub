/** Dekorativní rotující hvězda mezi sekcí Služby (#sluzby) a portfoliem (#portfolio). */
export function EditorialStarDivider() {
  return (
    <div
      className="ed-section-dark flex justify-center border-y border-[rgba(255,255,255,0.08)] py-8 md:py-10"
      aria-hidden
    >
      <span className="ed-editorial-star text-2xl leading-none text-[#C8FF00]">✦</span>
    </div>
  );
}
