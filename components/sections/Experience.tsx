import Image from "next/image";
import { experienceData } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative w-full py-24 px-[clamp(16px,3vw,48px)] bg-[#121212] flex flex-col items-center">
      <h2 className="text-white font-bold uppercase mb-10 md:mb-16 text-center" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
        EXPERIENCE
      </h2>
      <ol className="xp">
        {experienceData.map((job) => (
          <li key={job.company}>
            <div className="xp-logo"><Image src={job.imageSrc} alt="" fill sizes="(max-width: 900px) 100vw, 300px" /></div>
            <div>
              <p className="xp-when">{job.period}</p>
              <h3>{job.role}</h3>
              <p className="xp-where">{job.company}</p>
              <p className="xp-what">{job.description}</p>
            </div>
            <div className="xp-side">
              {job.facts.length > 0 && <dl>{job.facts.map((f) => <div key={f.label}><dt>{f.value}</dt><dd>{f.label}</dd></div>)}</dl>}
              <ul>{job.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              {job.ctaHref && <a href={job.ctaHref} target="_blank" rel="noopener noreferrer">{job.ctaLabel}</a>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
