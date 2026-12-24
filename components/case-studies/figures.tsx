import type { ReactNode } from "react";

function Figure({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <figure className="cs-figure">
      <p className="cs-figure-title">{title}</p>
      {children}
      <figcaption>{note}</figcaption>
    </figure>
  );
}

function Bars({ rows, max }: { rows: { label: string; value: number; text: string; strong?: boolean; low?: number; high?: number }[]; max: number }) {
  const pct = (v: number) => `${(v / max) * 100}%`;
  return (
    <div className="cs-bars">
      {rows.map((r) => (
        <div key={r.label} className="cs-bar">
          <span>{r.label}</span>
          <div className="cs-track">
            <i style={{ width: pct(r.value), background: r.strong ? "#fff" : "#7a7a7a" }} />
            {r.low !== undefined && r.high !== undefined && <em style={{ left: pct(r.low), width: pct(r.high - r.low) }} />}
          </div>
          <b>{r.text}</b>
        </div>
      ))}
    </div>
  );
}

export function EvaluationResult() {
  return (
    <Figure title="Wrong outcomes in production, with the old prompt set to 100" note="The thin lines show the margin of error. Before: a random sample of 500 answered calls. After: all answered calls over two days.">
      <Bars max={120} rows={[
        { label: "Before", value: 100, text: "100", low: 80, high: 120 },
        { label: "After", value: 65, text: "65", strong: true, low: 58, high: 71 },
      ]} />
    </Figure>
  );
}

const figures: Record<string, () => ReactNode> = {
  evaluation: () => (
    <>
      <EvaluationResult />
      <Figure title="Test calls graded correctly, by version" note="Each version ran on its own test set, so read this as a direction and not a ranking.">
        <Bars max={100} rows={[
          { label: "Reworded once", value: 25, text: "1 of 4" },
          { label: "Reworded twice", value: 47, text: "7 of 15" },
          { label: "Reworded again", value: 27, text: "4 of 15" },
          { label: "Reordered", value: 78, text: "21 of 27", strong: true },
        ]} />
      </Figure>
    </>
  ),
  "human-transfer": () => (
    <Figure title="20 transferred calls that had no recorded reason" note="Each circle is one call I read. Filled: the bot said it was connecting the customer, and the rule caught it. Empty: nothing in the transcript shows a transfer, and the rule stayed silent.">
      <div className="cs-dots" role="img" aria-label="13 filled circles and 7 empty circles">
        {Array.from({ length: 20 }, (_, i) => <i key={i} className={i < 13 ? "on" : ""} />)}
      </div>
    </Figure>
  ),
  observability: () => (
    <Figure title="What each layer can answer" note="I read them from the top and stop when the cause is clear.">
      <table className="cs-table">
        <thead><tr><th scope="col">Layer</th><th scope="col">Question</th><th scope="col">Tool</th></tr></thead>
        <tbody>
          <tr><th scope="row">Call records</th><td>Where do people drop off?</td><td>PostgreSQL</td></tr>
          <tr><th scope="row">Logs and traces</th><td>What did the system do?</td><td>Coralogix</td></tr>
          <tr><th scope="row">Transcript</th><td>What was said?</td><td>A stratified sample, read in full</td></tr>
          <tr><th scope="row">Evaluation record</th><td>How did the judge read it?</td><td>LLM judge and code checks</td></tr>
        </tbody>
      </table>
    </Figure>
  ),
  "voice-creation": () => (
    <Figure title="One reply, three meanings" note="The caller says &ldquo;okay&rdquo; each time. What the bot had managed to say decides what it means.">
      <dl className="cs-states">
        <div><dt>Asked</dt><dd><q>Can you pay it today?</q><p>&ldquo;Okay&rdquo; is an answer. Move on.</p></dd></div>
        <div><dt>Told</dt><dd><q>Your payment was due on Monday.</q><p>&ldquo;Okay&rdquo; means heard. Ask the question.</p></dd></div>
        <div><dt>Cut</dt><dd><q>Your payment was due on&hellip;</q><p>Go back to the first part not heard, and say it whole.</p></dd></div>
      </dl>
    </Figure>
  ),
  "prompt-size": () => (
    <Figure title="Evaluation prompt size, in tokens" note="The bars show the middle of the range across flows; the thin lines show the smallest and largest.">
      <Bars max={6500} rows={[
        { label: "Before", value: 5735, text: "5.4K to 6.1K", low: 5370, high: 6100 },
        { label: "After", value: 3035, text: "3.0K to 3.1K", strong: true, low: 2960, high: 3110 },
      ]} />
    </Figure>
  ),
};

export default function CaseFigure({ slug }: { slug: string }) {
  return figures[slug]?.() ?? null;
}
