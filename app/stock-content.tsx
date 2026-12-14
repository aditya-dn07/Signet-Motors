import { Armchair, AudioLines, CarFront, Check, ChevronRight, Gauge, KeyRound, ListChecks, ShieldCheck } from "lucide-react";

const featureIcons = {
  "Assisted Driving": Gauge,
  "Media, Display & connectivity": AudioLines,
  Safety: ShieldCheck,
  Security: KeyRound,
  "Interior and Comfort": Armchair,
  Exterior: CarFront,
};

export function StockFeatures({ features }: { features: Record<string, string[]> }) {
  return <div className="stock-feature-groups">{Object.entries(features).map(([group, items]) => {
    const Icon = featureIcons[group as keyof typeof featureIcons] || ListChecks;
    return <section key={group}>
      <div className="stock-feature-heading"><span className="stock-content-icon"><Icon aria-hidden="true" /></span><h3>{group}</h3></div>
      <ul role="list">{items.map((item, index) => <li key={`${item}-${index}`}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul>
    </section>;
  })}</div>;
}

export function StockDescription({ description }: { description: string }) {
  // Keep the source order and wording; only turn its existing lines into lists.
  const blocks = description.split(/\n\s*\n/).map(block => block.split("\n").filter(line => line.trim()));
  return <div className="stock-full-description">{blocks.map((lines, index) => {
    if (lines.length === 1 && /^Additional Features\s*:/i.test(lines[0])) {
      return <h3 className="stock-description-heading" key={index}><ListChecks aria-hidden="true" /><span>{lines[0]}</span></h3>;
    }
    return <ul role="list" className={`stock-description-list${lines.length === 1 ? " stock-description-note" : ""}`} key={index}>
      {lines.map((line, lineIndex) => <li key={lineIndex} className={line.length > 105 ? "stock-description-wide" : undefined}><ChevronRight aria-hidden="true" /><span>{line}</span></li>)}
    </ul>;
  })}</div>;
}
