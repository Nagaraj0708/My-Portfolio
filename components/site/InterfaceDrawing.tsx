import type { ReactNode } from "react";
import type { DrawingKind } from "@/data/work";

const rows = (count: number) => Array.from({ length: count }, (_, i) => i);

function Sidebar({ items }: { items: string[] }) {
  return (
    <>
      <rect className="side" x="0" y="0" width="270" height="900" />
      {items.map((item, i) => (
        <g key={item}>
          {i === 0 && <rect className="hot" x="0" y="118" width="8" height="44" />}
          <text className="on-side" x="48" y={149 + i * 72}>
            {item}
          </text>
        </g>
      ))}
    </>
  );
}

const drawings: Record<DrawingKind, () => ReactNode> = {
  clinic: () => (
    <>
      <Sidebar items={["Appointments", "Patients", "Records", "Reports", "Access"]} />
      <text className="t-lg" x="320" y="96">Appointments</text>
      <rect className="solid" x="1190" y="52" width="200" height="58" rx="8" />
      <rect className="panel" x="320" y="150" width="700" height="690" rx="10" />
      {rows(8).map((i) => (
        <line key={i} x1="320" x2="1020" y1={228 + i * 76} y2={228 + i * 76} />
      ))}
      {[[0, 1, 2], [1, 3, 1], [2, 0, 2], [0, 5, 2], [1, 6, 2], [2, 4, 3]].map(([col, row, span], i) => (
        <rect key={i} className={i === 1 ? "hot" : i % 2 ? "solid" : "bar"} x={350 + col * 222} y={164 + row * 76} width="200" height={span * 76 - 26} rx="6" />
      ))}
      <rect className="panel" x="1050" y="150" width="340" height="690" rx="10" />
      <text x="1086" y="206">Patient record</text>
      <circle className="bar" cx="1136" cy="290" r="50" />
      <rect className="solid" x="1206" y="264" width="140" height="16" />
      <rect className="bar" x="1206" y="298" width="96" height="14" />
      {rows(6).map((i) => (
        <g key={i}>
          <rect className="bar" x="1086" y={392 + i * 70} width="90" height="12" />
          <rect className="solid" x="1086" y={416 + i * 70} width={260 - (i % 3) * 50} height="14" />
        </g>
      ))}
    </>
  ),
  people: () => (
    <>
      <Sidebar items={["Recruitment", "Employees", "Leave", "Reviews", "Payroll"]} />
      <text className="t-lg" x="320" y="96">Recruitment</text>
      <rect className="solid" x="1190" y="52" width="200" height="58" rx="8" />
      {["Applied", "Interview", "Offer", "Hired"].map((stage, col) => (
        <g key={stage}>
          <text x={320 + col * 272} y="182">{stage}</text>
          <line x1={320 + col * 272} x2={574 + col * 272} y1="204" y2="204" />
          {rows([4, 3, 2, 3][col]).map((i) => (
            <g key={i}>
              <rect className="panel" x={320 + col * 272} y={228 + i * 154} width="254" height="134" rx="10" />
              <circle className={col === 3 ? "hot" : "bar"} cx={364 + col * 272} cy={276 + i * 154} r="24" />
              <rect className="solid" x={404 + col * 272} y={260 + i * 154} width={136 - (i % 2) * 30} height="14" />
              <rect className="bar" x={404 + col * 272} y={284 + i * 154} width="90" height="12" />
              <rect className="bar" x={340 + col * 272} y={324 + i * 154} width={200 - (i % 3) * 40} height="12" />
            </g>
          ))}
        </g>
      ))}
    </>
  ),
  stock: () => (
    <>
      <Sidebar items={["Stock", "Orders", "Search", "Alerts"]} />
      <rect className="panel" x="320" y="50" width="760" height="68" rx="34" />
      <circle className="bar" cx="362" cy="84" r="14" />
      <text x="396" y="92">Search products</text>
      <rect className="solid" x="1190" y="52" width="200" height="62" rx="8" />
      <rect className="panel" x="320" y="160" width="730" height="680" rx="10" />
      {rows(9).map((i) => {
        const level = [0.82, 0.64, 0.12, 0.9, 0.48, 0.7, 0.08, 0.56, 0.76][i];
        return (
          <g key={i}>
            <rect className="bar" x="350" y={188 + i * 72} width="44" height="44" rx="6" />
            <rect className="solid" x="420" y={203 + i * 72} width={210 - (i % 3) * 44} height="14" />
            <rect className="bar" x="720" y={201 + i * 72} width="290" height="18" rx="9" />
            <rect className={level < 0.2 ? "hot" : "solid"} x="720" y={201 + i * 72} width={290 * level} height="18" rx="9" />
          </g>
        );
      })}
      <rect className="panel" x="1080" y="160" width="310" height="320" rx="10" />
      <text x="1112" y="216">Low stock</text>
      {rows(2).map((i) => (
        <g key={i}>
          <rect className="hot" x="1112" y={256 + i * 96} width="12" height="60" />
          <rect className="solid" x="1144" y={264 + i * 96} width="190" height="14" />
          <rect className="bar" x="1144" y={292 + i * 96} width="120" height="12" />
        </g>
      ))}
      <rect className="panel" x="1080" y="510" width="310" height="330" rx="10" />
      <text x="1112" y="566">New order</text>
      {rows(3).map((i) => (
        <rect key={i} className="bar" x="1112" y={600 + i * 48} width={246 - i * 40} height="16" />
      ))}
      <rect className="solid" x="1112" y="762" width="246" height="50" rx="8" />
    </>
  ),
};

/** A schematic of the product's main screen, for work with no screenshot to show. */
export function InterfaceDrawing({ kind, finished = false }: { kind: DrawingKind; finished?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="sketch"
      data-finished={finished || undefined}
      aria-hidden="true"
    >
      {drawings[kind]()}
    </svg>
  );
}
