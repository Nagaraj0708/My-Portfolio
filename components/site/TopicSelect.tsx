"use client";

import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface Topic {
  value: string;
  detail: string;
  Icon: LucideIcon;
}

interface TopicSelectProps {
  name: string;
  label: string;
  topics: readonly Topic[];
}

/** Listbox following the ARIA select-only combobox pattern; posts through a hidden input. */
export function TopicSelect({ name, label, topics }: TopicSelectProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(0);
  const current = topics[selected];

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (index: number) => {
    setSelected(index);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (key === "Tab") {
      pick(active);
      return;
    }
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive(Math.min(active + 1, topics.length - 1)),
      ArrowUp: () => setActive(Math.max(active - 1, 0)),
      Home: () => setActive(0),
      End: () => setActive(topics.length - 1),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => setOpen(false),
    };
    const typed = key.length === 1 && key !== " " ? topics.findIndex((t) => t.value.toLowerCase().startsWith(key.toLowerCase())) : -1;
    if (moves[key]) {
      event.preventDefault();
      moves[key]();
    } else if (typed >= 0) {
      setActive(typed);
    }
  };

  return (
    <div ref={root} className="relative">
      <span id={`${id}-label`} className="mb-2 block font-medium">{label}</span>
      <input type="hidden" name={name} value={current.value} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className="field flex cursor-pointer items-center gap-3 text-left"
      >
        <current.Icon className="size-5 shrink-0 text-gold" aria-hidden="true" />
        <span id={`${id}-value`} className="flex-1">{current.value}</span>
        <ChevronDown className={`size-5 text-mist transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} data-open={open} className="select-menu">
        {topics.map(({ value, detail, Icon }, index) => (
          <li
            key={value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selected}
            data-active={index === active}
            onPointerDown={(event) => event.preventDefault()}
            onPointerMove={() => setActive(index)}
            onClick={() => pick(index)}
            className="select-option"
          >
            <span className="select-icon"><Icon className="size-5" aria-hidden="true" /></span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block font-semibold">{value}</span>
              <span className="text-sm text-mist">{detail}</span>
            </span>
            {index === selected && <Check className="size-5 shrink-0 text-gold" aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
