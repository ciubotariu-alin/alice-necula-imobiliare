import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
};

export default function SectionTitle({ eyebrow, title, lead, center }: Props) {
  return (
    <div className={`head-block ${center ? "center" : ""}`}>
      {eyebrow && <span className={`eyebrow ${center ? "" : "left"}`}>{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
