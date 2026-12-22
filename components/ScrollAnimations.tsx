"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_OK } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Keep in sync with the sticky rule in ProjectCard.module.css.
const CAN_STACK = `${MOTION_OK} and (min-width: 900px) and (min-height: 640px)`;

// Where each kind of element starts before it moves into place.
// Sections opt in with data-animate="slide", "rise" or "zoom".
const startPositions = {
  slide: { x: -60 },
  rise: { y: 40 },
  zoom: { scale: 0.85 },
};

// Renders nothing: it only animates HTML the server already sent.
export default function ScrollAnimations() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      animateEntrances();
      driftHero();
    });
    media.add(CAN_STACK, shrinkCoveredCards);
  });

  return null;
}

function animateEntrances() {
  for (const [name, startPosition] of Object.entries(startPositions)) {
    const elements = gsap.utils.toArray<HTMLElement>(
      `[data-animate="${name}"]`,
    );

    for (const element of elements) {
      // Never hide something the visitor can already see.
      const isBelowScreen =
        element.getBoundingClientRect().top > window.innerHeight;
      if (!isBelowScreen) continue;

      gsap.from(element, {
        ...startPosition,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 90%", once: true },
      });
    }
  }
}

function driftHero() {
  gsap.to("[data-hero-devices]", {
    y: 60,
    ease: "none",
    scrollTrigger: { start: 0, end: 700, scrub: true },
  });
}

// CSS makes the cards stick; this shrinks each one as the next covers it.
function shrinkCoveredCards() {
  const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");

  cards.slice(0, -1).forEach((card, index) => {
    gsap.to(card, {
      scale: 0.95,
      transformOrigin: "center top",
      ease: "none",
      scrollTrigger: {
        trigger: cards[index + 1],
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    });
  });
}
