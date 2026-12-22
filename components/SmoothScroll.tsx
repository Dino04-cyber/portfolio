"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Renders nothing: it only smooths the page's own scrolling.
export default function SmoothScroll() {
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, startLenis);
  });

  return null;
}

function startLenis() {
  // `anchors` makes links such as #contact scroll smoothly too.
  const lenis = new Lenis({ anchors: true });

  // GSAP's ticker runs once per frame. Letting it drive Lenis keeps the
  // scroll position and the scroll animations on the same clock.
  const updateLenis = (seconds: number) => lenis.raf(seconds * 1000);

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(updateLenis);
  // Without this, GSAP slows its clock after a delay and scrolling lags.
  gsap.ticker.lagSmoothing(0);

  // Runs if the visitor turns on reduced motion or leaves the page.
  return () => {
    gsap.ticker.remove(updateLenis);
    gsap.ticker.lagSmoothing(500, 33); // GSAP's default
    lenis.destroy();
  };
}
