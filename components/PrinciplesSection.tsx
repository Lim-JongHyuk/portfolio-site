"use client";

import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import PhilosophyCard from "@/components/PhilosophyCard";

type Principle = {
  index: string;
  titleKo: string;
  titleEn: string;
  description: string;
};

export default function PrinciplesSection({
  title,
  principles,
}: {
  title: string;
  principles: Principle[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-6 first:mt-16">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between border-t border-line py-5 text-left"
      >
        <span className="text-sm font-medium uppercase tracking-tight">
          {title}
        </span>
        <span
          className={`text-xl transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          {principles.map((p, i) => (
            <FadeIn key={p.index} delay={i * 0.08}>
              <PhilosophyCard {...p} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
