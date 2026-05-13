"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const CELL = 26;
const GAP = 5;
const CYAN = "#4FC3F7";
const VIOLET = "#9D7DFF";
const OFF_WHITE = "#E8EAEF";

const PH_CELLS: [number, number][] = [
  [0, 0],
  [1, 0],
  [2, 0],
  [0, 1],
  [2, 1],
  [0, 2],
  [1, 2],
  [2, 2],
  [0, 3],
  [0, 4],
  [5, 0],
  [8, 0],
  [5, 1],
  [8, 1],
  [5, 2],
  [6, 2],
  [7, 2],
  [8, 2],
  [5, 3],
  [8, 3],
  [5, 4],
  [8, 4],
];

const ACCENT = new Set(["2,0", "2,2", "8,2", "6,2"]);

function cellFill(col: number, row: number): string {
  const key = `${col},${row}`;
  if (ACCENT.has(key)) return CYAN;
  if (key === "7,2") return VIOLET;
  return OFF_WHITE;
}

function cellPulseClass(col: number, row: number): string | undefined {
  const fill = cellFill(col, row);
  if (fill === CYAN) return "hero-logo-pixel-pulse-cyan";
  if (fill === VIOLET) return "hero-logo-pixel-pulse-violet";
  return undefined;
}

type PixelHubLogoProps = {
  className?: string;
};

export function PixelHubLogo({ className = "" }: PixelHubLogoProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const cols = 9;
  const rows = 5;
  const gridW = cols * CELL + (cols - 1) * GAP;
  const gridH = rows * CELL + (rows - 1) * GAP;
  const pad = 56;
  const svgW = gridW + pad * 2;
  const svgH = gridH + pad * 2;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const gridLeft = -gridW / 2;
  const gridTop = -gridH / 2;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const cells = svg.querySelectorAll("[data-logo-cell]");
    gsap.set(cells, { scale: 0, opacity: 0, transformOrigin: "center center" });

    const nodes = svg.querySelectorAll("[data-logo-node]");
    gsap.set(nodes, { scale: 0, opacity: 0, transformOrigin: "center center" });

    const tl = gsap.timeline({ delay: 3.55 });
    tl.to(cells, {
      scale: 1,
      opacity: 1,
      duration: 0.48,
      stagger: { each: 0.032, from: "random" },
      ease: "back.out(1.65)",
    })
      .to(
        "[data-logo-ring]",
        { strokeOpacity: 0.5, duration: 0.75, ease: "power2.out" },
        "-=0.38",
      )
      .to(
        nodes,
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
        },
        "-=0.5",
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="hero-logo-float relative flex items-center justify-center">
        <div
          className="pointer-events-none absolute inset-0 scale-150 rounded-full opacity-[0.65] blur-[88px]"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(79,195,247,0.38) 0%, rgba(157,125,255,0.14) 45%, transparent 72%)",
          }}
        />

        <svg
          ref={svgRef}
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="relative z-[1] h-auto w-[min(88vw,360px)] max-w-[360px] md:w-[min(38vw,400px)] md:max-w-[400px]"
          aria-label="PixelHub logo"
          role="img"
        >
          <title>PixelHub</title>
          <defs>
            <filter id="pixel-hub-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            data-logo-ring
            cx={cx}
            cy={cy}
            r={Math.min(svgW, svgH) * 0.46}
            fill="none"
            stroke={CYAN}
            strokeWidth="1"
            strokeOpacity="0"
            strokeDasharray="10 12"
            className="logo-orbit-ring"
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />

          <g transform={`translate(${cx},${cy})`} filter="url(#pixel-hub-glow)">
            {PH_CELLS.map(([col, row]) => {
              const x = gridLeft + col * (CELL + GAP);
              const y = gridTop + row * (CELL + GAP);
              const pulse = cellPulseClass(col, row);
              return (
                <rect
                  key={`${col}-${row}`}
                  data-logo-cell
                  x={x}
                  y={y}
                  width={CELL}
                  height={CELL}
                  rx={5}
                  className={pulse}
                  fill={cellFill(col, row)}
                />
              );
            })}
          </g>

          <g transform={`translate(${cx},${cy})`}>
            <circle data-logo-node cx={gridW * 0.46} cy={-gridH * 0.52} r={5} fill={CYAN} opacity={0.92} />
            <circle data-logo-node cx={-gridW * 0.5} cy={gridH * 0.42} r={4} fill={VIOLET} opacity={0.88} />
            <circle data-logo-node cx={-gridW * 0.38} cy={-gridH * 0.58} r={3.5} fill={OFF_WHITE} opacity={0.7} />
          </g>
        </svg>
      </div>
    </div>
  );
}
