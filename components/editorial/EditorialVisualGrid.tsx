import Image from "next/image";
import { MegaDual } from "@/components/editorial/MegaDual";

type Cell = {
  src: string;
  type: "image" | "video";
  label: string;
  /** Tailwind col/row span helpers */
  span: string;
};

const CELLS: Cell[] = [
  { src: "/portfolio/Elemi-1.jpg", type: "image", label: "Elemi", span: "col-span-2 row-span-1 md:col-span-2" },
  { src: "/portfolio/Elemi-2.jpg", type: "image", label: "Elemi", span: "col-span-1 md:col-span-1" },
  { src: "/portfolio/kolowrat-1.jpg", type: "image", label: "Kolowrat", span: "col-span-1 row-span-2 md:col-span-1 md:row-span-2" },
  { src: "/portfolio/creditimmo.mp4", type: "video", label: "Credit Immo", span: "col-span-2 md:col-span-2" },
  { src: "/portfolio/kolowrat-4.jpg", type: "image", label: "Kolowrat", span: "col-span-1" },
  { src: "/portfolio/eli-saab.mp4", type: "video", label: "Elie Saab", span: "col-span-1 md:col-span-2" },
  { src: "/portfolio/oasis-4.jpg", type: "image", label: "Oasis", span: "col-span-1" },
  { src: "/portfolio/oasis-5.jpg", type: "image", label: "Oasis", span: "col-span-1" },
  { src: "/portfolio/Kolowrat-15.mp4", type: "video", label: "Kolowrat", span: "col-span-2 md:col-span-2" },
  { src: "/portfolio/ibz-5.jpg", type: "image", label: "IBZ", span: "col-span-1" },
  { src: "/portfolio/ibz-6.jpg", type: "image", label: "IBZ", span: "col-span-1" },
  { src: "/portfolio/oasis.mp4", type: "video", label: "Oasis", span: "col-span-2 md:col-span-2" },
];

export function EditorialVisualGrid() {
  return (
    <section id="visual-work" className="ed-section-dark border-t border-[rgba(255,255,255,0.08)] px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto mb-14 max-w-[1200px] md:mb-20">
        <MegaDual left="Visual" right="Work" leftVariant="dark-fill" rightVariant="dark-outline" />
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-4">
        {CELLS.map((cell) => (
          <div
            key={cell.src}
            data-visual-cell
            className={`group relative min-h-[140px] overflow-hidden bg-[#111] sm:min-h-[180px] md:min-h-[220px] ${cell.span}`}
          >
            {cell.type === "image" ? (
              <Image src={cell.src} alt={cell.label} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="(max-width:768px) 50vw, 25vw" />
            ) : (
              <video
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                src={cell.src}
                autoPlay
                muted
                loop
                playsInline
              />
            )}
            <div className="pointer-events-none absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="p-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0EB]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                {cell.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
