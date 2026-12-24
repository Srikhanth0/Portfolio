import { Experience } from "@/types";

export const experienceData: Experience[] = [
  {
    company: "Credgenics",
    role: "Forward Deployed Engineer Intern",
    period: "Aug 2026 – Present",
    description: "Build LLM voice agents for lenders, from the client's call script to production, in ten languages. I write the staged prompts and the evaluation prompts that grade every call, built the transfer from bot to human, and trace failed calls through SQL, logs and transcripts to one cause.",
    facts: [{ value: "20+", label: "voice agents built" }, { value: "10", label: "languages" }, { value: "5.7K to 3K", label: "tokens per graded call" }],
    skills: ["Prompt engineering", "LLM as judge", "Voice AI", "RAG", "PostgreSQL", "Azure AI Foundry"],
    imageSrc: "/experience/credgenics.webp",
    ctaLabel: "",
    ctaHref: ""
  },
  {
    company: "Beta IT Consultation & Services",
    role: "AR/VR Developer Intern",
    period: "Dec 2025 – Mar 2026",
    description: "Researched and successfully implemented a cloud-connected AR workflow using Google Colab-hosted Python servers exposed through secure API tunnel URLs. Integrated Unity applications with remotely hosted AI models, enabling dynamic model configuration, inference access, and real-time interaction for AR and 3D fashion visualization applications.",
    facts: [],
    skills: ["Unity", "Python", "Google Colab", "Stable Diffusion"],
    imageSrc: "/experience/beta.webp",
    ctaLabel: "View Certificate",
    ctaHref: "https://drive.google.com/file/d/1JfeQ-kzzzjG1Xh1-wfCOH6oXlgCBQPhE/view?usp=sharing"
  },
  {
    company: "Rasa.AI Labs",
    role: "AI/ML Intern",
    period: "Jul 2025 – Aug 2025",
    description: "Developed a Medical Assistant powered by Gemini APIs and Retrieval-Augmented Generation (RAG) pipelines for intelligent healthcare assistance. Integrated ECG interpretation models using Hugging Face, implemented prescription understanding workflows, and designed interactive 3D physical training experiences to improve healthcare learning and user engagement.",
    facts: [],
    skills: ["Gemini API", "RAG", "Hugging Face", "3D training"],
    imageSrc: "/experience/rasa_ai_labs_logo.webp",
    ctaLabel: "View Certificate",
    ctaHref: "https://drive.google.com/file/d/1HaZahjlZ0mrQU5tihLgyoxQ57JR-hxj8/view?usp=sharing"
  }
];
