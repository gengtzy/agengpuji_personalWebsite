"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const profiles = [
  { name: "LinkedIn", detail: "Experience & professional background", href: "https://www.linkedin.com/in/ageng-puji-pangestu-1850a3235/" },
  { name: "Behance", detail: "Interfaces & visual explorations", href: "https://www.behance.net/agengppangest" },
  { name: "Instagram", detail: "A little beyond the work", href: "https://www.instagram.com/ggngpjip_/" },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function Contact() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <Container>
        <div className="mb-10 flex items-center gap-3 border-t border-white/10 pt-7 md:mb-14">
          <span aria-hidden="true" className="h-px w-7 bg-[#05e448]" />
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">Have a project or a role in mind?</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20"
        >
          <div>
            <h2 id="contact-heading" className="text-[clamp(2.75rem,5.5vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.045em] text-white">
              Let&rsquo;s build<br />
              <span className="text-[#05e448]">what&rsquo;s next.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              From backend logic to the final interface, I care about how it works and how it feels. Let&rsquo;s talk about what you&rsquo;re working on.
            </p>

            <a
              href="https://wa.me/6282244958864"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Start a conversation on WhatsApp (opens in a new tab)"
              className="group mt-8 inline-flex min-h-14 items-center gap-6 rounded-lg bg-[#05e448] px-5 py-3 text-sm font-semibold text-[#02050A] transition-colors hover:bg-[#36ee6d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
            >
              Start a conversation
              <Arrow className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </a>
            <p className="mt-3 text-xs text-gray-500">Say hello on WhatsApp.</p>
          </div>

          <div className="lg:pt-2">
            <div className="mb-7 flex items-start gap-3 text-sm text-gray-300">
              <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#05e448]" />
              <p>Open to full-stack opportunities<span className="mt-1 block text-xs text-gray-500">Based in Indonesia</span></p>
            </div>

            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">Find me elsewhere</p>
            <ul className="border-t border-white/10">
              {profiles.map((profile, index) => (
                <li key={profile.name} className="border-b border-white/10">
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name}: ${profile.detail} (opens in a new tab)`}
                    className="group flex min-h-24 items-center gap-4 py-5 transition-colors hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
                  >
                    <span aria-hidden="true" className="self-start pt-1 font-mono text-[10px] text-gray-600">0{index + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium text-white transition-colors group-hover:text-[#05e448]">{profile.name}</span>
                      <span className="mt-1 block text-xs leading-5 text-gray-500">{profile.detail}</span>
                    </span>
                    <Arrow className="shrink-0 text-gray-500 transition-[color,transform] group-hover:text-[#05e448] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
