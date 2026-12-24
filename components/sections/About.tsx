"use client";

import { useState, useEffect, useRef } from "react";

const FACTS = [
  ["Work", "Forward Deployed Engineer Intern at Credgenics. More than 20 voice agents built, in ten languages."],
  ["Evaluation", "I write the prompts that grade calls, then check the grader against transcripts I read myself."],
  ["Projects", "Prompt Studio, a workbench for testing voice prompts, and MedBot, which won Thinkfinity 2026."],
  ["Degree", "B.Tech in Artificial Intelligence and Data Science, 2022 to 2026."],
];

export default function AboutSection() {
  const [isMounted, setIsMounted] = useState(false);
  const scene = useRef<HTMLDivElement>(null);

  // The Spline scene is a heavy page of its own: it starts once someone stops here, not while they scroll past.
  // On a phone the box is display: none, so it never intersects and never loads.
  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(() => { setIsMounted(true); io.disconnect(); }, 900);
    }, { threshold: 0.4 });
    io.observe(scene.current!);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, []);

  return (
    <section id="about" className="relative w-full min-h-screen py-20 px-[clamp(16px,3vw,48px)] bg-[#121212] flex flex-col justify-center items-center">
      <h2 className="text-white font-extrabold uppercase text-center mb-10 md:mb-12" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
        ABOUT ME
      </h2>
      <div className="ab">
        <div className="ab-text">
          <p>I build voice agents, then check that they did the right thing on the call.</p>
          <dl>
            {FACTS.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
        <div className="ab-scene" ref={scene}>
          {isMounted && <iframe src="https://my.spline.design/frostedglasstextureicon-kz5FnTH5OCRIGFxQK6VmKiDa/" title="Four floating 3D app icons" />}
        </div>
      </div>
    </section>
  );
}
