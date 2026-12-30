import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Work } from "@/components/home/Work";
import { Skills } from "@/components/home/Skills";
import { Core } from "@/components/home/Core";
import { Experience } from "@/components/home/Experience";
import { Notes } from "@/components/home/Notes";
import { SectionRail } from "@/components/home/SectionRail";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Work />
      <Skills />
      <Core />
      <Experience />
      <Notes />
      <SectionRail />
    </>
  );
}
