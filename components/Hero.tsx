"use client";

import Image from "next/image";
import Container from "./Container";
import { motion } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import Particles from "./Particles";

const icons = [
  { id: 1, src: "/images/figma.svg", alt: "Figma", color: "bg-purple-500/10" },
  { id: 2, src: "/images/tailwindcss.svg", alt: "Tailwind", color: "bg-blue-500/10" },
  { id: 3, src: "/images/github.svg", alt: "GitHub", color: "bg-gray-500/10" },
  { id: 4, src: "/images/react.svg", alt: "React", color: "bg-cyan-500/10" },
  { id: 5, src: "/images/laravel.svg", alt: "Laravel", color: "bg-blue-400/10" },
];

const positions = [
  "-top-2 right-0 h-16 w-16 lg:-top-4 lg:-right-2 lg:h-24 lg:w-24 z-30",
  "bottom-5 -right-3 h-14 w-14 lg:bottom-8 lg:-right-6 lg:h-20 lg:w-20 z-20",
  "-bottom-3 left-10 h-12 w-12 lg:-bottom-2 lg:left-12 lg:h-16 lg:w-16 z-20",
  "bottom-20 -left-5 h-16 w-16 lg:bottom-24 lg:-left-10 lg:h-24 lg:w-24 z-30",
  "-top-3 left-7 h-11 w-11 lg:top-0 lg:left-8 lg:h-14 lg:w-14 z-20",
];

const words = ["Frontend Developer", "UI/UX Designer", "Graphic Designer"];
const particleColors = ["#ffffff", "#05e448"];

function ArrowIcon({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={down ? "M12 5v14m-5-5 5 5 5-5" : "M7 17 17 7M7 7h10v10"} />
    </svg>
  );
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);
  const [greetingCount, setGreetingCount] = useState(0);
  const reduceMotion = usePrefersReducedMotion();
  const [typing, setTyping] = useState({
    wordIndex: 0,
    characterCount: words[0].length,
    deleting: false,
  });
  const currentWord = words[typing.wordIndex];

  useEffect(() => {
    if (reduceMotion || isOrbitPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % positions.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reduceMotion, isOrbitPaused]);

  useEffect(() => {
    if (reduceMotion) return;

    const isComplete = typing.characterCount === currentWord.length;
    const delay = typing.deleting ? 45 : isComplete ? 2000 : 100;
    const timer = setTimeout(() => {
      setTyping((previous) => {
        if (previous.deleting && previous.characterCount === 0) {
          return { wordIndex: (previous.wordIndex + 1) % words.length, characterCount: 0, deleting: false };
        }
        if (!previous.deleting && isComplete) {
          return { ...previous, deleting: true };
        }
        return { ...previous, characterCount: previous.characterCount + (previous.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [typing, currentWord, reduceMotion]);

  const handleSmoothScroll = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const target = document.getElementById(e.currentTarget.hash.slice(1));
    if (!target) return;

    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 88,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh items-center overflow-hidden pb-12 pt-28 md:pb-16 md:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-45">
        {!reduceMotion && (
          <Particles
            particleColors={particleColors}
            particleCount={120}
            particleSpread={10}
            speed={0.06}
            particleBaseSize={80}
            moveParticlesOnHover={false}
            alphaParticles
            disableRotation={false}
          />
        )}
      </div>

      <div className="relative z-10 w-full">
        <Container className="flex flex-col-reverse items-center gap-14 md:grid md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] md:gap-8 lg:gap-16">
          
          <motion.div 
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut" }}
            className="w-full min-w-0"
          >
            
            <motion.button
              type="button"
              aria-label="Say hello to Ageng"
              onHoverStart={() => setGreetingCount((count) => count + 1)}
              onFocus={() => setGreetingCount((count) => count + 1)}
              onClick={() => setGreetingCount((count) => count + 1)}
              className="group relative mb-8 inline-flex min-h-11 cursor-pointer select-none items-center gap-2 border border-white/20 bg-white/[0.025] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#05e448]/50 hover:bg-[#05e448]/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
            >
              <span aria-hidden="true" className="absolute -top-1 -left-1 h-1.5 w-1.5 bg-[#05e448]" />
              <span aria-hidden="true" className="absolute -top-1 -right-1 h-1.5 w-1.5 bg-[#05e448]" />
              <span aria-hidden="true" className="absolute -bottom-1 -left-1 h-1.5 w-1.5 bg-[#05e448]" />
              <span aria-hidden="true" className="absolute -bottom-1 -right-1 h-1.5 w-1.5 bg-[#05e448]" />
              Hi,
              <motion.span
                key={greetingCount}
                aria-hidden="true"
                initial={{ rotate: 0 }}
                animate={{ rotate: !reduceMotion && greetingCount > 0 ? [0, 18, -10, 18, -5, 0] : 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="inline-block origin-[70%_75%]"
              >
                👋
              </motion.span>
              I&apos;m Ageng
            </motion.button>

            <div className="space-y-3">
              <div className="relative flex items-center">
                <div aria-hidden="true" className="mr-3 h-px w-8 bg-[#05e448]" />
                <p aria-hidden="true" className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400 sm:text-sm">
                  Full Stack
                </p>
              </div>

              <h1 id="hero-heading" className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.08] tracking-tight text-white">
                <span className="sr-only">Full Stack </span>Web Developer<span className="text-[#05e448]">.</span>
              </h1>
              
              <div className="flex min-h-8 items-center pt-1">
                 <span className="sr-only">Also working in frontend development, UI/UX, and graphic design.</span>
                 <span aria-hidden="true" className="font-mono text-base font-medium text-[#05e448] sm:text-lg lg:text-xl">
                   {reduceMotion ? "Development & UI/UX" : currentWord.slice(0, typing.characterCount)}
                   {!reduceMotion && <span className="ml-1 motion-safe:animate-pulse">|</span>}
                 </span>
              </div>

            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400 sm:text-[15px]">
              I build end-to-end web applications with Laravel and React,
              with a focus on clear, considered interfaces.
            </p>

            <div className="mt-7 flex gap-3 sm:gap-4">
              <a 
                href="#contact"
                onClick={handleSmoothScroll}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#05e448] bg-[#05e448] px-4 py-3 text-sm font-semibold text-[#02050A] shadow-[0_4px_24px_rgba(5,228,72,0.12)] transition-colors hover:border-[#32ed68] hover:bg-[#32ed68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448] sm:flex-none sm:gap-3 sm:px-6"
              >
                Get in touch <ArrowIcon />
              </a>

              <a 
                href="/Ageng%20Puji%20Pangestu%20CV.pdf" 
                download="Ageng Puji Pangestu CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.025] px-4 py-3 text-sm font-medium text-gray-300 transition-colors hover:border-white/35 hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448] sm:flex-none sm:gap-3 sm:px-6"
              >
                My Resume
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />
                </svg>
              </a>
            </div>

            <a href="#about" onClick={handleSmoothScroll} className="mt-8 inline-flex min-h-11 items-center gap-3 font-mono text-[11px] text-gray-500 transition-colors hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]">
              <ArrowIcon down /> More about me
            </a>

          </motion.div>

          <motion.div 
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}  
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: "easeOut", delay: reduceMotion ? 0 : 0.15 }}
            onMouseEnter={() => setIsOrbitPaused(true)}
            onMouseLeave={() => setIsOrbitPaused(false)}
            className="relative flex w-full min-w-0 justify-center py-5 md:py-10"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-[#05e448]/[0.07] blur-[80px] lg:h-96 lg:w-96" />

            <div className="relative h-[240px] w-[240px] shrink-0 sm:h-[280px] sm:w-[280px] lg:h-[350px] lg:w-[350px]">
              <div aria-hidden="true" className="absolute -inset-3 rounded-full border border-white/[0.08]" />
              <div aria-hidden="true" className="absolute -inset-px rounded-full border border-[#05e448]/60 shadow-[0_0_30px_rgba(5,228,72,0.12)]" />

              <div className="w-full h-full rounded-full overflow-hidden bg-gray-800 relative z-10">
                <Image
                  src="/images/saya.svg"
                  alt="Ageng Puji Pangestu"
                  fill
                  sizes="(min-width: 1024px) 350px, (min-width: 640px) 280px, 240px"
                  loading="eager"
                  className="object-cover"
                />
              </div>

              {icons.map((icon, index) => {
                const positionIndex = (index + activeIndex) % positions.length;
                const currentPos = positions[positionIndex];

                return (
                  <motion.div
                    key={icon.id}
                    layout={!reduceMotion}
                    initial={false}
                    animate={{ opacity: 1 }}
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 45, damping: 18 }}
                    title={icon.alt}
                    className={`absolute flex items-center justify-center overflow-hidden rounded-xl border border-white/15 p-2 shadow-lg backdrop-blur-md transition-colors hover:border-[#05e448]/40 lg:rounded-2xl ${currentPos} ${icon.color}`}
                  >
                    <div className="relative flex h-full w-full items-center justify-center">
                      <Image
                        src={icon.src}
                        alt={icon.alt}
                        fill
                        sizes="(min-width: 1024px) 96px, 64px"
                        className="object-contain p-1"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </Container>
      </div>
    </section>
  );
}
