"use client";

import { useLayoutEffect, useRef } from "react";
import { attachEditorialAnimations } from "@/lib/editorialAnimations";
import { EditorialNav } from "@/components/editorial/EditorialNav";
import { EditorialHero } from "@/components/editorial/EditorialHero";
import { EditorialServices } from "@/components/editorial/EditorialServices";
import { EditorialStarDivider } from "@/components/editorial/EditorialStarDivider";
import { EditorialSelectedWork } from "@/components/editorial/EditorialSelectedWork";
import { EditorialVisualGrid } from "@/components/editorial/EditorialVisualGrid";
import { EditorialPricing } from "@/components/editorial/EditorialPricing";
import { EditorialContact } from "@/components/editorial/EditorialContact";
import { EditorialFooter } from "@/components/editorial/EditorialFooter";

export function EditorialHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const counter = counterRef.current;
    if (!root) return;
    return attachEditorialAnimations(root, counter);
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen">
      <EditorialNav counterRef={counterRef} />
      <main>
        <EditorialHero />
        <EditorialServices />
        <EditorialStarDivider />
        <EditorialSelectedWork />
        <EditorialVisualGrid />
        <EditorialPricing />
        <EditorialContact />
      </main>
      <EditorialFooter />
    </div>
  );
}
