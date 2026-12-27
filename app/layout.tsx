import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "500",
});

// Only used for the headline of the barber demo.
const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  style: "italic",
  weight: "400",
});

export const metadata: Metadata = {
  title: "WhatsApp booking websites in Cape Town | Osvaldino Jovete",
  description:
    "Websites that help Cape Town businesses get found and booked: WhatsApp booking, Google Business Profile setup and local SEO.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plexMono.variable} ${playfair.variable}`}
    >
      <body id="top">{children}</body>
    </html>
  );
}
