import Hero from "@/sections/hero";
import AboutVK from "@/sections/about-vk/AboutVK";
import Testimonials from "@/sections/testimonials";
import Faq from "@/sections/volne-kridla-faq";
import MediaShow from "@/sections/media-show";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export default function Home() {
  useDocumentMeta({
    title: "Problémové správanie a výcvik papagájov | Voľné krídla",
    description:
      "Papagáj hryzie, kričí alebo si trhá perie? Ing. Franka Benediková pomáha online riešiť problémové správanie papagájov: konzultácie, tréning aj voľné lietanie.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <AboutVK />
      <MediaShow />
      <Testimonials />
      <Faq />
    </>
  );
}
