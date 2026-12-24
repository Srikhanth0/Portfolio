"use client";

import { useState } from "react";
import Image from "next/image";

// The steps and routes match backend/app/langgraph/graph.py in the MedBot repository.
const STEPS = ["Safety gate", "Intent router", "Hybrid search", "Answer", "Citation check"];
const QUESTIONS = [
  { ask: "What does an HbA1c of 7.1 mean?", route: [0, 1, 2, 3, 4], result: "It searches the medical library by meaning and by keyword, then answers. Each citation has to match a passage it really retrieved." },
  { ask: "Show me a pistol squat", route: [0, 1, 3, 4], result: "No search needed. The router matches an exercise and the 3D coach performs it." },
  { ask: "I have chest pain", route: [0], result: "The model is never asked. The safety gate stops here and shows emergency numbers at once." },
];

export default function MedBot() {
  const [picked, setPicked] = useState(0);
  const q = QUESTIONS[picked];

  return (
    <article className="mb">
      <a className="mb-site" href="https://medbot-v2-two.vercel.app" target="_blank" rel="noopener noreferrer" aria-label="Open the MedBot website">
        <span className="mb-bar"><i /><i /><i /><span>medbot-v2-two.vercel.app</span></span>
        <Image src="/projects/medbot-landing.webp" alt="MedBot's landing page: AI-Powered Personal Health Intelligence, with vitals, a 3D avatar, a prescription scanner and a calendar" width={1440} height={1902} sizes="(max-width: 900px) 100vw, 660px" />
      </a>
      <div className="mb-side">
        <h3>MedBot</h3>
        <p className="mb-lead">A medical assistant that shows its sources and knows when to stop talking. Solo winner of the Thinkfinity 2026 hackathon.</p>
        <p className="mb-try">Pick a question to see how it is handled.</p>
        <div className="mb-questions">
          {QUESTIONS.map((x, i) => (
            <button key={x.ask} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{x.ask}</button>
          ))}
        </div>
        <ol className="mb-steps" key={picked}>
          {STEPS.map((s, i) => {
            const on = q.route.includes(i);
            return <li key={s} className={on ? "on" : ""} style={{ animationDelay: `${q.route.indexOf(i) * 160}ms` }}>{s}{!on && <span className="sr-only"> (skipped)</span>}</li>;
          })}
        </ol>
        <p className="mb-result" aria-live="polite">{q.result}</p>
        <div className="mb-links">
          <a href="https://medbot-v2-two.vercel.app" target="_blank" rel="noopener noreferrer">Open MedBot</a>
          <a href="https://github.com/Srikhanth0/Medbot_V2" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
        </div>
      </div>
    </article>
  );
}
