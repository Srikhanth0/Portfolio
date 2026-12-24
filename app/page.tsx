import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/Hero";
import JsonLd from "@/components/JsonLd";
import { SITE_CONSTANTS } from "@/data/constants";

const loadingFallback = () => <div className="min-h-[50vh] w-full animate-pulse bg-[#121212]/50" />;

const AboutSection = dynamic(() => import("@/components/sections/About"), { loading: loadingFallback });
const ExperienceSection = dynamic(() => import("@/components/sections/Experience"), { loading: loadingFallback });
const ProjectsSection = dynamic(() => import("@/components/sections/Projects"), { loading: loadingFallback });
const CaseStudiesSection = dynamic(() => import("@/components/sections/CaseStudies"), { loading: loadingFallback });
const SkillsSection = dynamic(() => import("@/components/sections/Skills"), { loading: loadingFallback });
const CertificatesSection = dynamic(() => import("@/components/sections/Certificates"), { loading: loadingFallback });
const ContactSection = dynamic(() => import("@/components/sections/Contact"), { loading: loadingFallback });

const { url, socials } = SITE_CONSTANTS;
const graph = {
  "@graph": [
    { "@type": "WebSite", "@id": `${url}/#website`, url, name: "Srikhanth", inLanguage: "en", publisher: { "@id": `${url}/#me` } },
    { "@type": "ProfilePage", "@id": `${url}/#page`, url, name: "Srikhanth, AI engineer", isPartOf: { "@id": `${url}/#website` }, mainEntity: { "@id": `${url}/#me` } },
    {
      "@type": "Person",
      "@id": `${url}/#me`,
      name: "Srikhanth",
      alternateName: "Srikhanth M",
      jobTitle: "AI Engineer",
      description: "AI engineer building LLM voice agents in ten languages, and the evaluations that prove they behave.",
      url,
      image: `${url}/hero/og.jpg`,
      address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: "Credgenics" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Sriram Engineering College" },
      knowsAbout: ["LLM voice agents", "LLM evaluation", "LLM as a judge", "Prompt engineering", "Voice agent observability", "Prompt caching"],
      sameAs: Object.values(socials),
    },
  ],
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full relative z-0">
      <JsonLd data={graph} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <CaseStudiesSection />
      <SkillsSection />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}
