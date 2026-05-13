"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** ScrollTrigger registrován při mountu layoutu (idempotentní). */
export function GsapPluginBootstrap() {
  return null;
}
