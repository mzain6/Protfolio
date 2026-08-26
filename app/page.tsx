import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { AIArchitectureSection } from "@/components/ai-architecture-section";
import { ExperienceSection } from "@/components/experience-section";
import { ResumeSection } from "@/components/resume-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AIArchitectureSection />
        <ExperienceSection />
        <ResumeSection />
        <ContactSection />
      </main>
    </>
  );
}
