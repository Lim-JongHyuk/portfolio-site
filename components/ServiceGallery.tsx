"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Placeholder from "./Placeholder";

const SERVICES = [
  "Web/APP design",
  "Prototyping",
  "Graphic design",
  "Art direction",
  "Development",
];

export default function ServiceGallery() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 sm:grid-cols-2">
      <div className="relative aspect-square w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Placeholder label={SERVICES[active]} className="h-full w-full" aspect="" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div>
        <h2 className="text-sm uppercase tracking-wide text-muted">Service</h2>
        <ul className="mt-4">
          {SERVICES.map((service, i) => (
            <li key={service} className="border-t border-line last:border-b">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`w-full py-3 text-left text-lg transition-colors duration-200 ${
                  active === i ? "text-ink" : "text-muted"
                }`}
              >
                {service}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
