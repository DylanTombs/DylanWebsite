import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WorkExperience } from "@/components/WorkExperience";
import { ContributionGraph } from "@/components/ContributionGraph";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ContributionGraph />
        <WorkExperience />
        <NewsletterSection />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
