"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

interface CertificateCardProps {
  title: string;
  publisher: string;
  date: string;
  logoSrc: string;
  certImageSrc: string;
}

export default function CertificateCard({
  title,
  publisher,
  date,
  logoSrc,
  certImageSrc,
}: CertificateCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const previewId = useId();
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      layout={!reduceMotion}
      className={`overflow-hidden border border-white/10 rounded-xl transition-colors duration-300 group ${
        isExpanded ? "border-[#05e448]/30 bg-white/[0.04]" : "bg-white/[0.025] hover:border-white/25"
      }`}
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={previewId}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className="flex w-full cursor-pointer items-center gap-4 p-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#05e448] sm:p-5"
      >
        <span className="relative block w-11 h-11 overflow-hidden bg-white/5 rounded-lg flex-shrink-0">
          <Image
            src={logoSrc}
            alt=""
            fill
            sizes="44px"
            className="object-contain p-1.5"
          />
        </span>
        <span className="block min-w-0 flex-1">
          <span className="block text-sm text-white font-medium leading-6 group-hover:text-[#05e448] transition">
            {title}
          </span>
          <span className="mt-1 block text-xs leading-5 text-gray-400">
            {publisher} • {date}
          </span>
        </span>
        <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${isExpanded ? "border-[#05e448]/30 text-[#05e448]" : "border-white/15 text-gray-400"}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M2 6h8" />
            {!isExpanded && <path d="M6 2v8" />}
          </svg>
        </span>
      </button>

      <div id={previewId}>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="relative mx-4 mb-4 h-56 sm:mx-5 sm:mb-5 md:h-80 rounded-lg overflow-hidden border border-white/10 bg-black/50">
                <Image
                  src={certImageSrc}
                  alt={`Certificate for ${title}`}
                  fill
                  sizes="(max-width: 767px) 90vw, 680px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
