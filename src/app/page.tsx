import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { ResumeSection } from "@/components/ResumeSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

export default function HomePage() {
  const resumeRelativePath = profile.resumePdfPath.replace(/^\/+/, "");
  const hasResumePdf = fs.existsSync(
    path.join(process.cwd(), "public", resumeRelativePath)
  );

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero hasResumePdf={hasResumePdf} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <ResumeSection hasResumePdf={hasResumePdf} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
