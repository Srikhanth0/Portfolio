export type SkillGroup = { name: string; text: string; tools: { icon: string; name: string; color: string; ink: string }[] };

// Icons are symbols in /skills-logo/sprite.svg (Simple Icons); color is each brand's own.
export const skillGroups: SkillGroup[] = [
  {
    name: "Voice agents",
    text: "Staged prompts, speech models compared by A/B test, language switching mid call, and the handover to a person.",
    tools: [
      { icon: "elevenlabs", name: "ElevenLabs", color: "#ffffff", ink: "#000" },
      { icon: "deepgram", name: "Deepgram", color: "#13ef93", ink: "#000" },
      { icon: "googlegemini", name: "Gemini, Gemma", color: "#8e75b2", ink: "#fff" },
      { icon: "qwen", name: "Qwen", color: "#6950ef", ink: "#fff" },
      { icon: "vllm", name: "vLLM", color: "#30a2ff", ink: "#000" },
    ],
  },
  {
    name: "Agents and evaluation",
    text: "LLM as judge, simulated callers, guardrails, tool calling, prompt caching, and retrieval with FAISS.",
    tools: [
      { icon: "claude", name: "Claude Code", color: "#d97757", ink: "#000" },
      { icon: "openai", name: "Codex", color: "#ffffff", ink: "#000" },
      { icon: "langchain", name: "LangChain", color: "#7fc8ff", ink: "#000" },
      { icon: "langgraph", name: "LangGraph", color: "#7fc8ff", ink: "#000" },
      { icon: "modelcontextprotocol", name: "MCP", color: "#ffffff", ink: "#000" },
      { icon: "huggingface", name: "Hugging Face", color: "#ffd21e", ink: "#000" },
    ],
  },
  {
    name: "Machine learning",
    text: "Fine-tuning, computer vision and OCR.",
    tools: [
      { icon: "pytorch", name: "PyTorch", color: "#ee4c2c", ink: "#fff" },
      { icon: "tensorflow", name: "TensorFlow", color: "#ff6f00", ink: "#000" },
      { icon: "scikitlearn", name: "scikit-learn", color: "#f7931e", ink: "#000" },
      { icon: "pandas", name: "pandas", color: "#e70488", ink: "#fff" },
      { icon: "opencv", name: "OpenCV", color: "#5c3ee8", ink: "#fff" },
    ],
  },
  {
    name: "Backend and data",
    text: "APIs, webhooks, and the SQL that finds out why a call failed.",
    tools: [
      { icon: "python", name: "Python", color: "#3776ab", ink: "#fff" },
      { icon: "fastapi", name: "FastAPI", color: "#009688", ink: "#fff" },
      { icon: "pydantic", name: "Pydantic", color: "#e92063", ink: "#fff" },
      { icon: "postgresql", name: "PostgreSQL", color: "#4169e1", ink: "#fff" },
      { icon: "sqlite", name: "SQLite", color: "#0f80cc", ink: "#fff" },
    ],
  },
  {
    name: "Cloud and operations",
    text: "MLOps, CI/CD, and logs and traces in Coralogix.",
    tools: [
      { icon: "googlecloud", name: "Google Cloud", color: "#4285f4", ink: "#fff" },
      { icon: "microsoftazure", name: "Azure", color: "#0078d4", ink: "#fff" },
      { icon: "amazonaws", name: "AWS", color: "#ff9900", ink: "#000" },
      { icon: "docker", name: "Docker", color: "#6172ff", ink: "#fff" },
      { icon: "git", name: "Git", color: "#f03c2e", ink: "#fff" },
      { icon: "githubactions", name: "GitHub Actions", color: "#2088ff", ink: "#fff" },
    ],
  },
  {
    name: "Web and 3D",
    text: "The interfaces around the models, and AR in Unity.",
    tools: [
      { icon: "nextdotjs", name: "Next.js", color: "#ffffff", ink: "#000" },
      { icon: "react", name: "React", color: "#61dafb", ink: "#000" },
      { icon: "typescript", name: "TypeScript", color: "#3178c6", ink: "#fff" },
      { icon: "tailwindcss", name: "Tailwind", color: "#06b6d4", ink: "#000" },
      { icon: "threedotjs", name: "Three.js", color: "#ffffff", ink: "#000" },
      { icon: "firebase", name: "Firebase", color: "#dd2c00", ink: "#fff" },
      { icon: "unity", name: "Unity", color: "#ffffff", ink: "#000" },
    ],
  },
];
