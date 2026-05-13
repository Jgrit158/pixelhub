export function EditorialFooter() {
  return (
    <footer className="ed-section-dark border-t border-[rgba(255,255,255,0.08)] px-4 py-10 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-[#999] sm:flex-row sm:items-center sm:justify-between" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
        <p>© 2026 PixelHub — kreativní web studio</p>
        <p>Plzeň &amp; remote</p>
      </div>
    </footer>
  );
}
