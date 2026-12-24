import { Certificate } from "@/types";

// Badges link to the issuer's own proof page (Google Skills or Credly); the OpenAI one links to the certificate itself.
export const certificatesData: Certificate[] = [
  {
    id: 1,
    title: "Build with Codex",
    issuer: "OpenAI and GeeksforGeeks, 2026",
    imageSrc: "/certificate/openai-codex.webp",
    href: "/certificate/openai-codex.webp",
    tag: "Agents",
    wide: true
  },
  {
    id: 2,
    title: "Agent Fundamentals",
    issuer: "Google Skills, December 2026",
    imageSrc: "/certificate/google-agent-fundamentals.webp",
    href: "https://www.skills.google/public_profiles/10c62302-ab76-480b-8df3-0e5056e884a7/badges/30475064",
    tag: "Agents"
  },
  {
    id: 3,
    title: "Google DeepMind: Train a Small Language Model",
    issuer: "Google Skills, October 2026",
    imageSrc: "/certificate/google-small-language-model.webp",
    href: "https://www.skills.google/public_profiles/10c62302-ab76-480b-8df3-0e5056e884a7/badges/29060371",
    tag: "Machine Learning"
  },
  {
    id: 4,
    title: "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
    issuer: "Google Cloud, August 2026",
    imageSrc: "/certificate/google-multimodal-rag.webp",
    href: "https://www.credly.com/badges/8f9486f0-ffcd-41e9-acdf-9328d7d264c9",
    tag: "Generative AI"
  },
  {
    id: 5,
    title: "Machine Learning Operations for Generative AI",
    issuer: "Google Skills, July 2026",
    imageSrc: "/certificate/google-mlops-genai.webp",
    href: "https://www.skills.google/public_profiles/10c62302-ab76-480b-8df3-0e5056e884a7/badges/26074206",
    tag: "MLOps"
  },
  {
    id: 6,
    title: "Implement CI/CD Pipelines on Google Cloud",
    issuer: "Google Cloud, December 2025",
    imageSrc: "/certificate/google-cicd.webp",
    href: "https://www.credly.com/badges/534f529c-fe80-4807-b287-17f6666ece64",
    tag: "DevOps"
  },
  {
    id: 7,
    title: "Professional Machine Learning Engineer Study Guide",
    issuer: "Google Skills, December 2025",
    imageSrc: "/certificate/google-pmle-study-guide.webp",
    href: "https://www.skills.google/public_profiles/10c62302-ab76-480b-8df3-0e5056e884a7/badges/20935770",
    tag: "Machine Learning"
  },
  {
    id: 8,
    title: "Introduction to Generative AI",
    issuer: "Google Skills, September 2025",
    imageSrc: "/certificate/google-intro-genai.webp",
    href: "https://www.skills.google/public_profiles/10c62302-ab76-480b-8df3-0e5056e884a7/badges/18087777",
    tag: "Generative AI"
  },
  {
    id: 9,
    title: "Machine Learning Foundations",
    issuer: "AWS Educate, 2025",
    imageSrc: "/certificate/aws-ml-foundations.webp",
    href: "https://www.credly.com/badges/94574dbb-b945-4932-b53a-f0f4e42ced66",
    tag: "Machine Learning"
  },
  {
    id: 10,
    title: "Introduction to Critical Infrastructure Protection",
    issuer: "OPSWAT, 2025",
    imageSrc: "/certificate/opswat-icip.webp",
    href: "https://www.credly.com/badges/09c2af42-0c3a-414e-9c02-65055e13ac49",
    tag: "Cybersecurity"
  },
  {
    id: 11,
    title: "AWS Knowledge: Cloud Essentials",
    issuer: "Amazon Web Services, 2024",
    imageSrc: "/certificate/aws-cloud-essentials.webp",
    href: "https://www.credly.com/badges/96dcdb7f-b3a2-49a9-bbdd-62dd819d72a0",
    tag: "Cloud"
  },
  {
    id: 12,
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "Amazon Web Services, 2024",
    imageSrc: "/certificate/aws-cloud-foundations.webp",
    href: "https://www.credly.com/badges/6c75e060-79e7-41af-aeac-7c7ca9cb8e18",
    tag: "Cloud"
  },
  {
    id: 13,
    title: "Journey to Cloud: Envisioning Your Solution",
    issuer: "IBM SkillsBuild, 2024",
    imageSrc: "/certificate/ibm-journey-to-cloud.webp",
    href: "https://www.credly.com/badges/0d16d484-2274-4523-b0ba-f4a365f1c2de",
    tag: "Cloud"
  },
  {
    id: 14,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco, 2024",
    imageSrc: "/certificate/cisco-cybersecurity.webp",
    href: "https://www.credly.com/badges/d543bf8c-7cec-429f-afc8-19d63fd4b3a2",
    tag: "Cybersecurity"
  },
];
