import Intro from "@/components/intro/Intro";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Vocational from "@/components/sections/Vocational";
import Approach from "@/components/sections/Approach";
import Modality from "@/components/sections/Modality";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Summary from "@/components/sections/Summary";
import Marquee from "@/components/sections/Marquee";
import Trust from "@/components/sections/Trust";
import MotionSystem from "@/components/site/MotionSystem";
import { homeFaqs } from "@/lib/content";
import { faqSchema, homePageSchema, jsonLd } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <Intro />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(homeFaqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(homePageSchema())} />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Vocational />
      <Approach />
      <Modality />
      <Trust />
      <Faq items={homeFaqs} intro="Algunas respuestas para que puedas decidir con más información antes de escribirme." />
      <Summary />
      <Contact />
      <MotionSystem />
    </>
  );
}
