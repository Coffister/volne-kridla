import VolneKridlaIntro from "@/sections/volne-kridla-intro";
import VolneKridlaTraining from "@/sections/volne-kridla-training";
import VolneKridlaChat from "@/sections/volne-kridla-chat";
import VolneKridlaTarget from "@/sections/volne-kridla-target";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { visibility } from "@/content/visibility";

export default function VolneKridla() {
  useDocumentMeta({
    title: "Kurz a tréning voľného lietania papagájov",
    description:
      "Kurz voľného lietania papagájov: privolanie (recall), target tréning, bezpečnostné zásady a postupná príprava na prvý voľný let. Vedie Ing. Franka Benediková.",
    path: "/volne-kridla",
  });

  return (
    <>
      <VolneKridlaIntro />
      <VolneKridlaTraining />
      <VolneKridlaChat />
      {visibility.showTargetTraining && <VolneKridlaTarget />}
    </>
  );
}
