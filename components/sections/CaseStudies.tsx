import Link from "next/link";
import { EvaluationResult } from "@/components/case-studies/figures";
import { caseStudies } from "@/data/case-studies";

export default function CaseStudiesSection() {
  const [lead, ...rest] = caseStudies;
  return (
    <section id="case-studies" className="relative w-full py-16 md:py-24 px-[clamp(16px,3vw,48px)] bg-[#121212] flex flex-col items-center">
      <h2 className="text-white font-bold uppercase mb-4 text-center" style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)" }}>
        CASE STUDIES
      </h2>
      <p className="cs-intro">Five problems from building voice agents that real people answer. What broke, what I tried, and how I know it worked.</p>

      <div className="w-full max-w-[1240px]">
        <Link href={`/case-studies/${lead.slug}`} className="cs-lead">
          <div>
            <h3>{lead.title}</h3>
            <p>{lead.summary}</p>
            <span className="cs-more">Read the case study</span>
          </div>
          <EvaluationResult />
        </Link>
        <ul className="cs-list">
          {rest.map((c) => (
            <li key={c.slug}>
              <Link href={`/case-studies/${c.slug}`}>
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <strong>{c.result}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
