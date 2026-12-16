/** Abstract "layers taking form": stacked isometric planes resolving into a solid shape. */
const W = 190;
const H = 104;
const CX = 260;

function plane(cy: number, w = W, h = H, cx = CX) {
  return `M${cx} ${cy - h} ${cx + w} ${cy} ${cx} ${cy + h} ${cx - w} ${cy}Z`;
}

function gridLines(cy: number) {
  const lines: string[] = [];
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    // lines parallel to each pair of edges
    lines.push(
      `M${CX - W + W * t} ${cy - H * t} L${CX + W * t} ${cy + H - H * t}`,
      `M${CX - W + W * t} ${cy + H * t} L${CX + W * t} ${cy - H + H * t}`,
    );
  }
  return lines.join(" ");
}

export function HeroArt({ className }: { className?: string }) {
  const bw = 78;
  const bh = 43;
  const top = 150;
  const depth = 62;
  return (
    <svg viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      <circle cx={CX} cy="250" r="235" className="stroke-foreground/8" />
      <circle cx={CX} cy="250" r="168" className="stroke-foreground/6" strokeDasharray="2 8" />

      {/* corner guides */}
      <g className="stroke-foreground/15" strokeDasharray="3 6">
        <path d={`M${CX - W} 196 V404 M${CX + W} 196 V404 M${CX} 300 V508`} />
      </g>

      <g className="animate-float" style={{ animationDelay: "-1s" }}>
        <path d={plane(404)} className="fill-foreground/[0.03] stroke-foreground/20" />
      </g>
      <g className="animate-float" style={{ animationDelay: "-2.5s" }}>
        <path d={plane(336)} className="fill-foreground/[0.04] stroke-foreground/25" />
        <path d={gridLines(336)} className="stroke-foreground/10" />
      </g>
      <g className="animate-float" style={{ animationDelay: "-4s" }}>
        <path d={plane(268)} className="fill-primary/15 stroke-primary/70" />
        <path d={gridLines(268)} className="stroke-primary/25" />
      </g>

      {/* the form that emerges */}
      <g className="animate-float" style={{ animationDelay: "-5.5s" }}>
        <path
          d={`M${CX - bw} ${top} V${top + depth} L${CX} ${top + depth + bh} V${top + bh}Z`}
          className="fill-primary/55"
        />
        <path
          d={`M${CX + bw} ${top} V${top + depth} L${CX} ${top + depth + bh} V${top + bh}Z`}
          className="fill-primary/30"
        />
        <path d={plane(top, bw, bh)} className="fill-primary" />
        <path
          d={`M${CX + 120} ${top - 60} h56 M${CX + 148} ${top - 88} v56`}
          className="stroke-foreground/50"
        />
      </g>

      <g className="fill-brand">
        <circle cx={CX - W} cy="268" r="4" />
        <circle cx={CX + W} cy="268" r="4" />
        <circle cx={CX} cy="372" r="4" />
      </g>
      <g className="fill-foreground/60">
        <circle cx={CX - W} cy="404" r="2.5" />
        <circle cx={CX + W} cy="404" r="2.5" />
        <circle cx={CX} cy="508" r="2.5" />
      </g>
    </svg>
  );
}
