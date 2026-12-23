import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Projects from "@/components/Projects";

// The build fails if this page ever stops being fully static.
export const ensureStatic = "navigation";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Packages />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
