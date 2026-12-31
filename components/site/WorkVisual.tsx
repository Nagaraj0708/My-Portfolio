import Image from "next/image";
import type { WorkItem } from "@/data/work";
import { InterfaceDrawing } from "./InterfaceDrawing";

interface WorkVisualProps {
  item: WorkItem;
  stage: "drawing" | "finished";
  sizes: string;
  eager?: boolean;
}

export function WorkVisual({ item, stage, sizes, eager = false }: WorkVisualProps) {
  if (item.visual.type === "drawing") {
    return <InterfaceDrawing kind={item.visual.kind} finished={stage === "finished"} />;
  }
  return (
    <Image
      src={item.visual[stage]}
      alt={stage === "finished" ? `Home page of ${item.title}` : ""}
      width={1440}
      height={900}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="block size-full object-cover"
    />
  );
}
