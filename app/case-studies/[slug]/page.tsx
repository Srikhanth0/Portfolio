import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import CaseFigure from "@/components/case-studies/figures";
import { caseStudies } from "@/data/case-studies";
import { SITE_CONSTANTS } from "@/data/constants";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  const title = `${study.searchTitle} | Srikhanth`, url = `/case-studies/${slug}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: { title, description: study.summary, url, siteName: "Srikhanth", type: "article", authors: [SITE_CONSTANTS.url], images: ["/hero/og.jpg"] },
    twitter: { card: "summary_large_image", title, description: study.summary, images: ["/hero/og.jpg"] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const home = SITE_CONSTANTS.url, url = `${home}/case-studies/${slug}`;
  return (
    <main className="cs-page">
      <JsonLd data={{ "@graph": [
        { "@type": "TechArticle", "@id": `${url}#article`, url, mainEntityOfPage: url, headline: study.title, alternativeHeadline: study.searchTitle, description: study.summary, image: `${home}/hero/og.jpg`, inLanguage: "en", author: { "@type": "Person", "@id": `${home}/#me`, name: "Srikhanth", url: home } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Srikhanth", item: home }, { "@type": "ListItem", position: 2, name: study.searchTitle, item: url }] },
      ] }} />
      <article>
        <header>
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <strong>{study.result}</strong>
        </header>
        <CaseFigure slug={slug} />
        {study.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <div>{s.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
          </section>
        ))}
      </article>
      <nav aria-label="More case studies">
        <Link href="/#case-studies">All case studies</Link>
        <Link href={`/case-studies/${next.slug}`}><span>Next</span>{next.title}</Link>
      </nav>
    </main>
  );
}
