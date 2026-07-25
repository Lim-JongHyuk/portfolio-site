"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import StatusBadge from "./StatusBadge";
import SocialLinks from "./SocialLinks";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Project", href: "/project" },
  { label: "Graphic", href: "/graphic" },
  { label: "Article", href: "/article" },
  { label: "Contact", href: "/#contact" },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-3">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          onClick={onNavigate}
          className="group relative inline-block w-fit text-sm text-ink"
        >
          {item.label}
          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-ink transition-all duration-300 ease-out group-hover:w-full" />
        </Link>
      ))}
    </nav>
  );
}

function ContactBlock({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="space-y-4 text-sm">
      <p className="text-muted">
        Have a project in mind?
        <br />
        Book a call today.
      </p>
      <a
        href="mailto:whd1232132@gmail.com"
        className="group relative inline-block w-fit"
      >
        whd1232132@gmail.com
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-ink transition-all duration-300 ease-out group-hover:w-full" />
      </a>
      <Link
        href="/#contact"
        onClick={onNavigate}
        className="group relative block w-fit transition-transform duration-200 hover:translate-x-0.5"
      >
        Contact us →
      </Link>

      <SocialLinks />

      <p className="pt-4 text-xs text-muted">
        Jonghyuk Lim.
        <br />
        All rights reserved.
      </p>
    </div>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden h-full w-72 flex-col justify-between border-r border-line px-6 py-8 lg:flex">
        <div>
          <span className="text-xs uppercase tracking-widest text-muted">
            Since 2021
          </span>
          <Link
            href="/"
            className="mt-3 block text-lg font-semibold tracking-tight"
          >
            JONGHYUK LIM
          </Link>
          <div className="mt-4 flex items-center justify-between gap-2">
            <StatusBadge />
            <ThemeToggle />
          </div>
          <div className="mt-10">
            <NavList />
          </div>
        </div>
        <div className="mt-10">
          <ContactBlock />
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed left-0 right-0 top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-paper/90 px-5 backdrop-blur lg:hidden">
        <Link href="/" className="text-base font-semibold tracking-tight">
          JONGHYUK LIM
        </Link>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`h-px w-6 bg-ink transition-all duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-ink transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-ink transition-all duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-paper px-6 pb-10 pt-24 lg:hidden"
          >
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25, delay: 0.05 }}
            >
              <div className="flex items-center justify-between gap-2">
                <StatusBadge />
                <ThemeToggle />
              </div>
              <div className="mt-8 text-2xl">
                <nav className="flex flex-col gap-5">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="w-fit font-medium"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </motion.div>
            <motion.div
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25, delay: 0.12 }}
            >
              <ContactBlock onNavigate={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
