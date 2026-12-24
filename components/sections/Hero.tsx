import HeroScene from "@/components/ui/hero-scene";
import SideRays from "@/components/ui/SideRays";
import { SITE_CONSTANTS } from "@/data/constants";

const WAVE = [0.45, 0.8, 1, 0.6, 0.9, 0.5];
const VOICES = ["elevenlabs", "deepgram", "googlegemini"];
const ISSUERS = ["googlecloud", "openai", "amazonaws"];
const STAR = "M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z";

const Logos = ({ names }: { names: string[] }) => (
  <span className="hero-logos" aria-hidden="true">
    {names.map((name) => <i key={name}><svg><use href={`/skills-logo/sprite.svg#${name}`} /></svg></i>)}
  </span>
);

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      <div className="hero-rays">
        <SideRays speed={1.6} rayColor1="#ffffff" rayColor2="#c9c9c9" intensity={2.4} spread={1.7} origin="top-right" saturation={0} blend={0.6} falloff={1.5} />
      </div>

      <div className="hero-copy">
        <h1>
          <span className="hero-name">Srikhanth</span>{" "}
          <span className="hero-line">gives machines a voice.</span>
        </h1>
        <p>AI engineer building LLM voice agents in ten languages, on a platform that handles 400K to 600K calls a week.</p>
        <div className="hero-actions">
          <a href="#case-studies" className="hero-primary">Read the case studies</a>
          <a href={SITE_CONSTANTS.resumeUrl} target="_blank" rel="noopener noreferrer" className="hero-secondary">Resume</a>
        </div>
      </div>

      <svg className="hero-wires" viewBox="0 0 1440 981" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M214 480C214 560 262 640 420 662" />
        <path pathLength="1" d="M1224 590C1224 640 1180 672 1068 682" />
      </svg>

      <div className="hero-stage">
        <HeroScene className="hero-scene" alt="A statue of Srikhanth in a lapis suit with gold seams, looking up into the light while cards of the work circle above the face" />
      </div>

      <div className="hero-corners">
        <p className="hero-note hero-note-top">AI engineer<br />in Chennai, India</p>
        <a href="#case-studies" className="hero-card hero-card-left">
          <span className="hero-wave" aria-hidden="true">{WAVE.map((h, i) => <i key={i} style={{ height: `${h * 100}%`, animationDelay: `${i * -0.37}s` }} />)}</span>
          <b>From call script to live agent</b>
          <span>First draft to production in one week</span>
        </a>
        <a href="#skills" className="hero-card hero-card-right">
          <Logos names={VOICES} />
          <b>Ten languages, one voice</b>
          <span>It can switch in the middle of a call</span>
        </a>
        <svg className="hero-badge" viewBox="-50 -50 100 100" aria-hidden="true">
          <defs><path id="hero-badge-arc" d="M0-37a37 37 0 1 1-.01 0" /></defs>
          <g><text textLength="228"><textPath href="#hero-badge-arc">Voice agents, evaluation, prompts, </textPath></text></g>
          <path d={STAR} />
        </svg>
        <a href="#certificates" className="hero-note hero-note-left">14 certificates from Google,<br />OpenAI, AWS and more<Logos names={ISSUERS} /></a>
        <p className="hero-note hero-note-right"><svg viewBox="-15 -16 30 32" aria-hidden="true"><path d={STAR} /></svg>Fewer mistakes.<br />Better calls.</p>
      </div>
    </section>
  );
}
