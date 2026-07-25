"use client";

import { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="scroll-mt-20 bg-neutral-950 px-6 py-16 text-neutral-50 sm:px-10 sm:py-20">
      <div className="mx-auto max-w-content">
        <span className="text-xs uppercase tracking-widest text-neutral-400">
          (006)
        </span>
        <h2 className="mt-4 text-3xl font-medium sm:text-4xl">
          Let&apos;s build together.
        </h2>

        <div className="mt-6 max-w-lg text-sm text-neutral-400">
          <p className="font-medium text-neutral-50">
            How can I start a project with you?
          </p>
          <p className="mt-2">
            이메일로 프로젝트 개요를 보내주시면 빠르게 회신드리겠습니다.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div>
              <label className="block text-xs uppercase tracking-wide text-neutral-400">
                Name
              </label>
              <input
                type="text"
                placeholder="Jane Smith"
                className="mt-2 w-full border-b border-neutral-600 bg-transparent py-2 text-base outline-none placeholder:text-neutral-500 focus:border-neutral-50 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-neutral-400">
                Email
              </label>
              <input
                type="email"
                placeholder="jane@framer.com"
                className="mt-2 w-full border-b border-neutral-600 bg-transparent py-2 text-base outline-none placeholder:text-neutral-500 focus:border-neutral-50 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wide text-neutral-400">
                Message
              </label>
              <textarea
                placeholder="Enter your message"
                rows={4}
                className="mt-2 w-full border-b border-neutral-600 bg-transparent py-2 text-base outline-none placeholder:text-neutral-500 focus:border-neutral-50 sm:text-sm"
              />
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center gap-2 text-sm hover:opacity-70"
            >
              {submitted ? "Thanks — reach out anytime →" : "Submit →"}
            </button>
          </form>

          <div className="flex flex-col justify-between gap-10">
            <div className="text-sm">
              <span className="text-xs uppercase tracking-wide text-neutral-400">
                Email
              </span>
              <a
                href="mailto:whd1232132@gmail.com"
                className="mt-2 block text-lg hover:opacity-70"
              >
                whd1232132@gmail.com
              </a>
            </div>

            <div>
              <span className="text-xs uppercase tracking-wide text-neutral-400">
                Stay Updated
              </span>
              <form
                className="mt-2 flex gap-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="name@email.com"
                  className="w-full border-b border-neutral-600 bg-transparent py-2 text-base outline-none placeholder:text-neutral-500 focus:border-neutral-50 sm:text-sm"
                />
                <button type="submit" className="whitespace-nowrap text-sm hover:opacity-70">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-neutral-700 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-4">
            {["Home", "About", "Project", "Article", "Contact"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </nav>
          <p>Jonghyuk Lim. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
