"use client";

import { useEffect, useState } from "react";

const LINE_1 = "Design Principles define my work:";
const LINE_2 = "Intuitive, Effortless, and Purposeful.";
const FULL_TEXT = `${LINE_1}\n${LINE_2}`;

const TYPE_SPEED = 40;
const DELETE_SPEED = 22;
const HOLD_TIME = 2200;
const RESTART_DELAY = 600;

export default function TypewriterHeadline() {
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && length < FULL_TEXT.length) {
      timeout = setTimeout(() => setLength((l) => l + 1), TYPE_SPEED);
    } else if (!deleting && length === FULL_TEXT.length) {
      timeout = setTimeout(() => setDeleting(true), HOLD_TIME);
    } else if (deleting && length > 0) {
      timeout = setTimeout(() => setLength((l) => l - 1), DELETE_SPEED);
    } else {
      timeout = setTimeout(() => setDeleting(false), RESTART_DELAY);
    }

    return () => clearTimeout(timeout);
  }, [length, deleting]);

  const shown = FULL_TEXT.slice(0, length);
  const [line1, line2 = ""] = shown.split("\n");

  return (
    <h1 className="min-h-[5rem] text-3xl font-medium leading-snug sm:min-h-[8rem] sm:text-5xl">
      <span aria-hidden="true">
        {line1}
        {shown.includes("\n") && <br />}
        {line2}
        <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.15em] animate-pulse bg-ink" />
      </span>
      <span className="sr-only">{FULL_TEXT}</span>
    </h1>
  );
}
