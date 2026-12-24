"use client";

import { useEffect, useRef, useState } from "react";

// The six chapters of Prompt Studio's own landing page, recorded from its 3D scene.
const CHAPTERS = [
  { id: "hear", name: "Hear", title: "Hear your voice agent before your customers do", text: "A globe of prompt text that moves with the sound of a call. Copper is the agent, blue is the caller." },
  { id: "write", name: "Write", title: "A prompt is only words until someone calls", text: "Write in a real editor. The call draws itself as a map while you type, and a mistake is marked on its line." },
  { id: "talk", name: "Talk", title: "Then the words get a voice", text: "Call the agent from the browser. Cut in, go quiet, change the subject, and watch which stage it is in." },
  { id: "check", name: "Check", title: "Every call has to get through the checks", text: "Plain code checks each reply and a judge scores the whole call. A call that fails drops out in red, with the reason." },
  { id: "trace", name: "Trace", title: "See where every second went", text: "Who spoke, how long the agent thought, and the line of the prompt behind a bad answer." },
  { id: "improve", name: "Improve", title: "Change one line and hear the difference", text: "The changed line glows green. Old and new are replayed side by side before anything is kept." },
];

export default function PromptStudio() {
  const [at, setAt] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const now = CHAPTERS[at];

  useEffect(() => {
    const v = video.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [at]);

  return (
    <article className="ps">
      <div className="ps-stage">
        <video key={now.id} ref={video} src={`/projects/studio-${now.id}.mp4`} poster={`/projects/studio-${now.id}.webp`} muted loop playsInline preload="none" aria-hidden="true" />
        <div className="ps-copy">
          <h3>Prompt Studio</h3>
          <div key={now.id} className="ps-words" aria-live="polite">
            <p className="ps-title">{now.title}</p>
            <p>{now.text}</p>
          </div>
        </div>
      </div>
      <div className="ps-tabs" role="group" aria-label="Prompt Studio, step by step">
        {CHAPTERS.map((c, i) => <button key={c.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{c.name}</button>)}
      </div>
      <dl className="ps-facts">
        <div><dt>15 simulated callers</dt><dd>Some cooperate, some are hostile, and some try to trick the agent into leaking details.</dd></div>
        <div><dt>Repairs that must prove themselves</dt><dd>It rewords the lines behind a failed call, then replays old and new three times. If a call that passed now fails, the repair is refused.</dd></div>
        <div><dt>Read only by design</dt><dd>It parses prompt files without running them, hides secrets and never writes to production.</dd></div>
      </dl>
      <p className="ps-stack">Built with Next.js, Three.js, React Flow, FastAPI, SQLite and deepeval. The pictures come from its landing page and the calls are made up; the code is private, and I am happy to demo it.</p>
    </article>
  );
}
