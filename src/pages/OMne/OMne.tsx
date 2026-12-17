import OMneIntro from "@/sections/o-mne-intro";
import OMneFreedom from "@/sections/o-mne-freedom";
import { useDocumentMeta } from "@/lib/useDocumentMeta";

export default function OMne() {
  useDocumentMeta({
    title: "Ing. Franka Benediková | trénerka papagájov",
    description:
      "Ing. Franka Benediková žije s papagájmi viac než 20 rokov. Pomáha majiteľom riešiť problémové správanie papagájov, vedie tréning aj výcvik voľného lietania.",
    path: "/o-mne",
  });

  return (
    <>
      <OMneIntro />
      <OMneFreedom />
    </>
  );
}
