import Loader from "@/components/sections/Loader";
import Aurora from "@/components/sections/Aurora";
import Grain from "@/components/sections/Grain";
import Cursor from "@/components/sections/Cursor";
import Luma from "@/components/interactive/Luma";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import ChapterDesign from "@/components/sections/ChapterDesign";
import Services from "@/components/sections/Services";
import Zoom from "@/components/sections/Zoom";
import Concepts from "@/components/sections/Concepts";
import Includes from "@/components/sections/Includes";
import ChapterCode from "@/components/sections/ChapterCode";
import Process from "@/components/sections/Process";
import TryBrand from "@/components/interactive/TryBrand";
import Faq from "@/components/interactive/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import SectionRule from "@/components/SectionRule";
import SiteEffects from "@/components/SiteEffects";

export default function Home() {
  return (
    <>
      <Loader />
      <Aurora />
      <Grain />
      <Cursor />
      <Luma />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <ChapterDesign />
        <SectionRule n="01" name="Servicios" side="Lo que hacemos" />
        <Services />
        <Zoom />
        <SectionRule n="02" name="Conceptos" side="Webs de ejemplo" />
        <Concepts />
        <SectionRule n="03" name="Incluido" side="Sin letra chica" />
        <Includes />
        <ChapterCode />
        <SectionRule n="04" name="Proceso" side="Cuatro pasos" />
        <Process />
        <SectionRule n="05" name="Probá tu marca" side="Tu web en 10 segundos" />
        <TryBrand />
        <SectionRule n="06" name="Preguntas" side="Dudas frecuentes" />
        <Faq />
        <SectionRule n="07" name="Contacto" side="Hablemos" />
        <Contact />
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
