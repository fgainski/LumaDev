import Loader from "@/components/sections/Loader";
import Aurora from "@/components/sections/Aurora";
import Grain from "@/components/sections/Grain";
import Cursor from "@/components/sections/Cursor";
import Luma from "@/components/interactive/Luma";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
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
import { getDict, type Lang } from "@/i18n";

/** La página completa. Es la misma en los dos idiomas; solo cambian los textos (src/i18n). */
export default function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const rule = (k: string) => ({ name: t.rules[k][0], side: t.rules[k][1] });
  return (
    <>
      <Loader t={t} />
      <Aurora />
      <Grain />
      <Cursor />
      <Luma t={t.luma} tb={t.tryBrand} waText={t.waText} />
      <Nav t={t} />
      <main>
        <Hero t={t} />
        <ChapterDesign t={t} />
        <SectionRule n="01" {...rule("services")} />
        <Services t={t} />
        <Zoom t={t} />
        <SectionRule n="02" {...rule("concepts")} />
        <Concepts t={t} />
        <SectionRule n="03" {...rule("includes")} />
        <Includes t={t} />
        <ChapterCode t={t} />
        <SectionRule n="04" {...rule("process")} />
        <Process t={t} />
        <SectionRule n="05" {...rule("tryBrand")} />
        <TryBrand t={t.tryBrand} />
        <SectionRule n="06" {...rule("faq")} />
        <Faq t={t.faq} />
        <SectionRule n="07" {...rule("contact")} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <SiteEffects />
    </>
  );
}
