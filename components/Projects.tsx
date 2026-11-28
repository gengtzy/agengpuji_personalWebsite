"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { motion, useMotionValue } from "framer-motion";
import Container from "./Container";
import { allProjects } from "@/data/projects";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";

const CATEGORIES = [
  { id: "all", label: "All projects" },
  { id: "web", label: "Web apps" },
  { id: "ui", label: "UI & design" },
] as const;

type Category = (typeof CATEGORIES)[number]["id"];
type Project = (typeof allProjects)[number];
type GalleryLayout = { travel: number; step: number; viewportHeight: number; stageHeight: number; desktop: boolean };

// A little more than one horizontal pixel per scroll pixel keeps the full collection manageable.
const SCROLL_SPEED = 2.2;
const clamp = (value: number, maximum: number) => Math.max(0, Math.min(value, maximum));
const formatIndex = (value: number) => String(value).padStart(2, "0");

function Arrow({ direction = "up-right" }: { direction?: "left" | "right" | "down" | "up-right" }) {
  const paths = {
    left: "M19 12H5m7-7-7 7 7 7",
    right: "M5 12h14m-7-7 7 7-7 7",
    down: "M12 5v14m-7-7 7 7 7-7",
    "up-right": "M7 17 17 7M7 7h10v10",
  };
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[direction]} />
    </svg>
  );
}

function ProjectCard({ project, index, total, active }: { project: Project; index: number; total: number; active: boolean }) {
  const isDesign = project.category === "ui";
  const primaryUrl = isDesign ? project.link : project.visit || project.link;
  const primaryLabel = isDesign ? "View design" : project.visit ? "Visit website" : "View source";
  const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]";

  return (
    <article aria-labelledby={`project-title-${project.id}`} className="group grid h-full overflow-hidden rounded-2xl border border-white/10 bg-[#080d13] transition-colors hover:border-white/25 lg:grid-cols-[0.45fr_0.55fr]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0d131b] lg:aspect-auto lg:border-b-0 lg:border-r">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          fill
          sizes="(min-width: 1280px) 405px, (min-width: 1024px) 369px, (min-width: 640px) 520px, 90vw"
          className="object-contain p-3 transition-transform duration-500 motion-safe:group-hover:scale-[1.025] sm:p-5"
        />
        <span aria-hidden="true" className="absolute bottom-3 left-3 rounded bg-[#02050A]/85 px-2 py-1 font-mono text-[10px] tracking-widest text-gray-300 lg:bottom-5 lg:left-5">
          {formatIndex(index + 1)} / {formatIndex(total)}
        </span>
      </div>

      <div className="flex min-w-0 flex-col p-5 lg:p-6">
        <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#05e448]">
          <span aria-hidden="true" className="h-px w-4 bg-current" />
          {isDesign ? "Interface & visual design" : "Web development"}
        </p>
        <h3 id={`project-title-${project.id}`} className="text-xl font-medium leading-7 tracking-tight text-white">{project.title}</h3>
        <p className="mt-3 text-[13px] leading-[1.65] text-gray-400">{project.description}</p>

        <ul aria-label={`Tools used for ${project.title}`} className="mb-5 mt-5 flex flex-wrap gap-x-3 gap-y-2">
          {project.techStack.map((tech) => (
            <li key={tech.name} className="flex items-center gap-1.5 text-[11px] leading-4 text-gray-400">
              <Image src={tech.icon} alt="" width={13} height={13} className="h-[13px] w-[13px] object-contain" />
              {tech.name}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 border-t border-white/10 pt-3">
          <a href={primaryUrl} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1} aria-label={`${primaryLabel}: ${project.title} (opens in a new tab)`} className={`inline-flex min-h-11 items-center gap-3 text-sm font-medium text-white transition-colors hover:text-[#05e448] ${focusClass}`}>
            {primaryLabel} <Arrow />
          </a>
          {!isDesign && project.visit && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" tabIndex={active ? 0 : -1} aria-label={`Source code: ${project.title} (opens in a new tab)`} className={`inline-flex min-h-11 items-center gap-2 text-xs text-gray-400 transition-colors hover:text-white ${focusClass}`}>
              <Image src="/images/github2.svg" alt="" width={14} height={14} />
              Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [layout, setLayout] = useState<GalleryLayout>({ travel: 0, step: 1, viewportHeight: 0, stageHeight: 0, desktop: false });
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const progress = useMotionValue(0);
  const canPin = layout.desktop && layout.travel > 0 && !reduceMotion;
  // On short screens, let the content enter fully before pinning its bottom edge.
  // The extra height must not switch desktop users back to a swipe-only gallery.
  const pinOffset = layout.stageHeight - layout.viewportHeight;
  const filteredProjects = activeCategory === "all" ? allProjects : allProjects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const content = contentRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!content || !viewport || !track) return;

    let frame = 0;
    function measure() {
      if (!content || !viewport || !track) return;
      const first = track.children[0] as HTMLElement | undefined;
      const second = track.children[1] as HTMLElement | undefined;
      const travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const next = {
        travel,
        step: first && second ? second.offsetLeft - first.offsetLeft : first?.offsetWidth || 1,
        viewportHeight: window.innerHeight,
        stageHeight: Math.max(window.innerHeight, content.offsetHeight + 128),
        desktop: window.innerWidth >= 1024,
      };
      setLayout((previous) => Object.keys(next).every((key) => previous[key as keyof GalleryLayout] === next[key as keyof GalleryLayout]) ? previous : next);
    }
    function queueMeasurement() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(queueMeasurement);
    observer.observe(content);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", queueMeasurement);
    queueMeasurement();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", queueMeasurement);
    };
  }, [activeCategory]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset = canPin
        ? clamp(-((sectionRef.current?.getBoundingClientRect().top || 0) + pinOffset) * SCROLL_SPEED, layout.travel)
        : viewportRef.current?.scrollLeft || 0;
      x.set(canPin ? -offset : 0);
      progress.set(layout.travel ? offset / layout.travel : 0);
      setActiveIndex(Math.min(filteredProjects.length - 1, Math.round(offset / layout.step)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const viewport = viewportRef.current;
    if (canPin && viewport) viewport.scrollLeft = 0;
    window.addEventListener("scroll", onScroll, { passive: true });
    viewport?.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      viewport?.removeEventListener("scroll", onScroll);
    };
  }, [canPin, pinOffset, layout.travel, layout.step, filteredProjects.length, x, progress]);

  function moveTo(index: number, behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth") {
    const offset = clamp(index * layout.step, layout.travel);
    if (canPin && sectionRef.current) {
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: sectionTop + pinOffset + offset / SCROLL_SPEED, behavior });
    } else {
      viewportRef.current?.scrollTo({ left: offset, behavior });
    }
  }

  function changeCategory(category: Category) {
    if (category === activeCategory) return;
    if (canPin && sectionRef.current) {
      const top = sectionRef.current.getBoundingClientRect().top;
      if (top < -pinOffset) window.scrollTo({ top: window.scrollY + top + pinOffset, behavior: "instant" });
    }
    if (viewportRef.current) viewportRef.current.scrollLeft = 0;
    x.set(0);
    progress.set(0);
    setActiveIndex(0);
    setActiveCategory(category);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = activeIndex + 1; break;
      case "ArrowLeft": next = activeIndex - 1; break;
      case "Home": next = 0; break;
      case "End": next = filteredProjects.length - 1; break;
      default: return;
    }
    event.preventDefault();
    moveTo(clamp(next, filteredProjects.length - 1));
  }

  function skipGallery() {
    const contact = document.getElementById("contact");
    if (!contact) return;
    window.scrollTo({ top: contact.getBoundingClientRect().top + window.scrollY - 88, behavior: "instant" });
  }

  return (
    <section ref={sectionRef} id="project" aria-labelledby="projects-heading" data-scroll-mode={canPin ? "pinned" : "native"} className="relative scroll-mt-24" style={canPin ? { height: layout.stageHeight + layout.travel / SCROLL_SPEED } : undefined}>
      <div className={canPin ? "sticky flex flex-col justify-center pb-8 pt-24" : "py-20 md:py-28"} style={canPin ? { height: layout.stageHeight, top: -pinOffset } : undefined}>
        <Container>
          <div ref={contentRef}>
            <header className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                  <span aria-hidden="true" className="h-px w-7 bg-[#05e448]" />
                  Built & designed
                </p>
                <h2 id="projects-heading" className="text-4xl font-semibold tracking-tight text-white md:text-5xl">My <span className="text-[#05e448]">projects.</span></h2>
              </div>
              <p className="max-w-64 text-sm leading-relaxed text-gray-400 sm:text-right">Web applications and visual work, from concept to implementation.</p>
            </header>

            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-white/10 sm:flex-row sm:items-center sm:gap-5">
              <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-4 gap-y-1">
                {CATEGORIES.map((category) => (
                  <button key={category.id} type="button" aria-pressed={activeCategory === category.id} aria-controls="project-gallery" onClick={() => changeCategory(category.id)} className={`flex min-h-12 cursor-pointer items-center gap-2 border-b-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05e448] ${activeCategory === category.id ? "border-[#05e448] text-white" : "border-transparent text-gray-500 hover:text-gray-200"}`}>
                    {category.label}
                    <span className={`font-mono text-[10px] ${activeCategory === category.id ? "text-[#05e448]" : "text-gray-500"}`}>{formatIndex(category.id === "all" ? allProjects.length : allProjects.filter((project) => project.category === category.id).length)}</span>
                  </button>
                ))}
              </div>
              <p id="project-gallery-help" className="pb-3 font-mono text-[10px] text-gray-500 sm:pb-0">
                {canPin ? "Scroll down to explore right" : "Swipe or use the arrows"}
                <span className="sr-only">. Focus the gallery and use Left, Right, Home, or End to navigate.</span>
              </p>
            </div>

            <p role="status" className="sr-only">{filteredProjects.length} projects in {CATEGORIES.find((category) => category.id === activeCategory)?.label}.</p>
            <div ref={viewportRef} id="project-gallery" role="region" aria-roledescription="carousel" aria-label="Project gallery" aria-describedby="project-gallery-help" tabIndex={0} onKeyDown={handleKeyDown} className={`${canPin ? "overflow-clip" : "snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:thin]"} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]`}>
              <motion.ul ref={trackRef} style={{ x }} className="relative flex w-max items-stretch gap-4 lg:gap-6">
                {filteredProjects.map((project, index) => (
                  <li key={project.id} data-project-index={index} className="w-[calc(100vw-56px)] max-w-[520px] shrink-0 snap-start scroll-mx-0 sm:w-[520px] lg:w-[820px] lg:max-w-none xl:w-[900px]">
                    <ProjectCard project={project} index={index} total={filteredProjects.length} active={index === activeIndex} />
                  </li>
                ))}
              </motion.ul>
            </div>

            <footer className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-4">
              <span aria-label={`Project ${activeIndex + 1} of ${filteredProjects.length}`} className="min-w-14 font-mono text-xs text-gray-500"><span className="text-white">{formatIndex(activeIndex + 1)}</span> / {formatIndex(filteredProjects.length)}</span>
              <div aria-hidden="true" className="relative h-px min-w-8 flex-1 bg-white/10"><motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-[#05e448]" /></div>
              <div role="group" aria-label="Gallery navigation" className="flex gap-2">
                <button type="button" aria-label="Previous project" aria-controls="project-gallery" disabled={activeIndex === 0} onClick={() => moveTo(activeIndex - 1)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-[#05e448]/50 hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448] disabled:cursor-default disabled:opacity-25"><Arrow direction="left" /></button>
                <button type="button" aria-label="Next project" aria-controls="project-gallery" disabled={activeIndex === filteredProjects.length - 1} onClick={() => moveTo(activeIndex + 1)} className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-[#05e448]/50 hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448] disabled:cursor-default disabled:opacity-25"><Arrow direction="right" /></button>
              </div>
              <a href={activeCategory === "ui" ? "https://www.behance.net/agengppangest" : "https://github.com/gengtzy?tab=repositories"} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-xs text-gray-400 transition-colors hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]">More on {activeCategory === "ui" ? "Behance" : "GitHub"} <Arrow /></a>
              {canPin && <button type="button" onClick={skipGallery} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs text-gray-500 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]">Skip gallery <Arrow direction="down" /></button>}
            </footer>
          </div>
        </Container>
      </div>
    </section>
  );
}
