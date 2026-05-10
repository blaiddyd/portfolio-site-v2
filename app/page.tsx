import FloatingShapes from "@/components/FloatingShapes";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import ArtGallery from "@/components/ArtGallery";
import Languages from "@/components/Languages";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <div className="grid-bg" />
      <FloatingShapes />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <ArtGallery />
        <Languages />
        <Contact />
      </main>
      <footer className="footer">
        BUILT WITH ⚡ AND TOO MUCH COFFEE ☕ • 2026
      </footer>
    </>
  );
}
