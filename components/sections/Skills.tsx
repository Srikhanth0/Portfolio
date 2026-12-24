import { skillGroups } from "@/data/skills";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative w-full py-24 px-[clamp(16px,3vw,48px)] bg-[#121212] flex flex-col items-center">
      <h2 className="text-white font-bold uppercase mb-10 md:mb-16 text-center" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
        TECHNICAL SKILLS
      </h2>
      <ul className="sk">
        {skillGroups.map((g) => (
          <li key={g.name}>
            <div>
              <h3>{g.name}</h3>
              <p>{g.text}</p>
            </div>
            <ul>
              {g.tools.map((t) => (
                <li key={t.name}>
                  <i style={{ backgroundColor: t.color, color: t.ink }}><svg aria-hidden="true"><use href={`/skills-logo/sprite.svg#${t.icon}`} /></svg></i>
                  {t.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
