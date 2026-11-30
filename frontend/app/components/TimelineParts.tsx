import type { LucideIcon } from "lucide-react";

/** Pill that sits on the timeline line to start a group */
export function TimelineLabel({ id, icon: Icon, children }: { id?: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div id={id} data-row className="relative flex lg:justify-center">
      <span data-node className="timeline-label">
        <Icon size={14} />
        {children}
      </span>
    </div>
  );
}

/** One row of the timeline: a dot on the line and a card on the left or right (always right on mobile) */
export function TimelineItem({ id, side, children }: { id?: string; side: "left" | "right"; children: React.ReactNode }) {
  const left = side === "left";
  return (
    <div id={id} data-row className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pl-0">
      <span data-node className="timeline-node" aria-hidden />
      <span
        aria-hidden
        className={`timeline-connector hidden lg:block ${left ? "right-1/2" : "left-1/2"}`}
      />
      <div className={`timeline-card ${left ? "from-left lg:col-start-1" : "from-right lg:col-start-2"}`}>
        {children}
      </div>
    </div>
  );
}
