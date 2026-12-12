export default function SectionLabel({ lead, children }: { lead?: string; children: string }) {
  return <p className="eyebrow">
    {lead && <><span className="eyebrow-lead">{lead}</span>{" "}</>}
    <span className="eyebrow-detail">{children}</span>
  </p>;
}
