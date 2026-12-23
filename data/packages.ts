import { whatsappLink } from "@/lib/contact";

export const packages = [
  {
    name: "Start",
    setup: "From R5,500",
    monthly: "then from R500 a month",
    features: [
      "One-page website, with more pages if you need them",
      "Google Business Profile setup",
      "WhatsApp button",
      "Hosting",
      "Small changes",
      "Growth tips guide",
    ],
    link: whatsappLink(
      "Hi Osvaldino, I'd like to ask about the Start package and what it costs.",
    ),
  },
  {
    name: "Grow",
    setup: "From R5,500",
    monthly: "then from R1,500 a month",
    features: [
      "Everything in Start",
      "Profile posts",
      "Review replies",
      "Local search improvements",
      "Monthly report",
    ],
    link: whatsappLink(
      "Hi Osvaldino, I'd like to ask about the Grow package and what it costs.",
    ),
  },
];
