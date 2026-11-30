"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import Container from "./Container";
import CertificateCard from "./CertificateCard";

const TABS = [
  { id: "biodata", label: "Biodata", description: "A little about me" },
  {
    id: "experience",
    label: "Experience",
    description: "Where I've contributed",
  },
  {
    id: "certificate",
    label: "Certificates",
    description: "Learning along the way",
  },
];

const TOOLKIT = [
  {
    label: "Frontend",
    tools: [
      ["HTML5", "html5.svg"],
      ["CSS3", "css3.svg"],
      ["JavaScript", "js.svg"],
      ["React", "react2.svg"],
      ["Tailwind CSS", "tailwindcss2.svg"],
      ["Bootstrap", "bootstrap5.svg"],
    ],
  },
  {
    label: "Backend",
    tools: [
      ["PHP", "php.svg"],
      ["Laravel", "laravel2.svg"],
      ["MySQL", "mysql.svg"],
    ],
  },
  {
    label: "Tools & design",
    tools: [
      ["GitHub", "github2.svg"],
      ["Visual Studio Code", "vscode.svg"],
      ["Docker", "docker.svg"],
      ["Postman", "postman.svg"],
      ["Figma", "figma2.svg"],
    ],
  },
];

interface ExperienceEntry {
  company: string;
  role: string;
  type: string;
  date: string;
  location?: string;
  current?: boolean;
  description: string;
  contributions: string[];
  tools?: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "PT Sarjana Muda Perkasa",
    role: "Junior Web Developer",
    type: "Contract",
    date: "Oct 2026 — Present",
    location: "Bekasi, West Java, Indonesia · Remote",
    current: true,
    description:
      "Maintaining, enhancing, and providing technical support for existing Laravel-based web applications.",
    contributions: [
      "Perform routine application maintenance to support system stability and functionality.",
      "Identify, troubleshoot, and resolve bugs in existing web applications.",
      "Develop new features and enhance existing functionality based on user and project requirements.",
      "Test and validate application updates and feature enhancements.",
      "Support project planning, task management, development time estimation, progress tracking, and deadline monitoring using ClickUp.",
      "Prepare technical documentation and project progress reports.",
    ],
    tools: [
      "Laravel",
      "PHP",
      "Visual Studio Code",
      "Docker",
      "Postman",
      "ClickUp",
      "OpenAI Codex",
    ],
  },
  {
    company: "PT Surveyor Indonesia",
    role: "Project Support (Field Survey & Data Support)",
    type: "Freelance",
    date: "May 2026 — Oct 2026",
    location: "Surabaya, East Java, Indonesia · Hybrid",
    description:
      "Supported the operational and technical aspects of PLN's extra-high-voltage overhead power line (SUTET) Right-of-Way (ROW) infrastructure projects under the coordination of PT Surveyor Indonesia.",
    contributions: [
      "Conducted field surveys and gathered data on the conditions of transmission line routes.",
      "Recorded, compiled, and verified field data for project reporting.",
      "Assisted in preparing technical and visual design materials to complete project documentation.",
    ],
  },
  {
    company: "SzonaRempah",
    role: "Graphic Designer",
    type: "Freelance",
    date: "Okt 2022 — Jan 2026",
    description:
      "Building a consistent visual identity for a herbal product business, from the social feed to the product shelf.",
    contributions: [
      "Created Instagram and TikTok content to support brand awareness and customer engagement.",
      "Designed menus, banners, brochures, and product catalogs with Canva and Figma.",
      "Developed packaging and labels for new herbal product lines.",
      "Worked directly with the owner to translate marketing concepts into a consistent visual identity.",
    ],
  },
  {
    company: "PT Solusi Identitas Global Net",
    role: "UI/UX Designer",
    type: "Internship",
    date: "Agu 2025 - Des 2025",
    description:
      "Turning application requirements into clear interfaces and prototypes, in close collaboration with developers.",
    contributions: [
      "Designed and prototyped web application interfaces in Figma around user needs and project requirements.",
      "Mapped wireframes, user flows, and site maps to simplify complex information structures.",
      "Contributed color palettes, typography, and iconography to the product design system.",
      "Collaborated with developers on design handoff and implementation.",
    ],
  },
];

const CERTIFICATES = [
  {
    title: "Web Developer",
    publisher: "Badan Nasional Sertifikasi Profesi (BNSP)",
    date: "2026",
    logoSrc: "/images/bnsp.png",
    certImageSrc: "/images/bnspimg.png",
  },
  {
    title: "AI Productivity and AI API Integration for Developers",
    publisher: "Hacktiv8 Indonesia",
    date: "2025",
    logoSrc: "/images/hacktiv.svg",
    certImageSrc: "/images/hacktifCert.jpg",
  },
  {
    title: "UIUX Design",
    publisher: "dibimbing.id",
    date: "2025",
    logoSrc: "/images/dibimbing.jpg",
    certImageSrc: "/images/dibimbingcert.jpg",
  },
];

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default function About() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = usePrefersReducedMotion();
  const selectedTab = TABS[activeTab];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex = index;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % TABS.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + TABS.length) % TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 py-20 md:py-28"
    >
      <Container>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <header className="mb-10 flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
            <div>
              <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
                <span aria-hidden="true" className="h-px w-7 bg-[#05e448]" />
                Behind the work
              </p>
              <h2
                id="about-heading"
                className="text-4xl font-semibold tracking-tight text-white md:text-5xl"
              >
                About <span className="text-[#05e448]">me.</span>
              </h2>
            </div>
            <p className="max-w-64 text-sm leading-relaxed text-gray-400 sm:text-right">
              Web development, interface design, and hands-on project
              experience.
            </p>
          </header>

          <div className="grid items-start gap-9 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <aside className="min-w-0 lg:sticky lg:top-28">
              <div className="mb-7 flex items-center gap-4 lg:mb-9">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/5">
                  <Image
                    src="/images/saya.svg"
                    alt="Ageng Puji Pangestu"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold tracking-tight text-white">
                    Ageng Puji Pangestu
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Full Stack Web Developer
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="About me"
                className="grid grid-cols-3 border-b border-white/10 lg:grid-cols-1 lg:border-b-0 lg:border-l"
              >
                {TABS.map((tab, index) => (
                  <button
                    key={tab.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    id={`about-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === index}
                    aria-controls="about-panel"
                    tabIndex={activeTab === index ? 0 : -1}
                    onClick={() => setActiveTab(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`group relative flex min-h-14 cursor-pointer items-center justify-center gap-2 py-4 text-left transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448] sm:gap-3 sm:px-1 lg:justify-start lg:px-5 lg:py-5 ${activeTab === index ? "text-white" : "text-gray-400 hover:bg-white/[0.025] hover:text-white"}`}
                  >
                    {activeTab === index && (
                      <motion.span
                        layoutId="about-active-tab"
                        aria-hidden="true"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 450, damping: 36 }
                        }
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-[#05e448] lg:-left-px lg:bottom-0 lg:right-auto lg:top-0 lg:h-auto lg:w-0.5"
                      />
                    )}
                    <span
                      className={`font-mono text-[10px] sm:text-xs ${activeTab === index ? "text-[#05e448]" : "text-gray-500"}`}
                    >
                      0{index + 1}
                    </span>
                    <span>
                      <span className="block text-xs font-medium sm:text-sm lg:text-base">
                        {tab.label}
                      </span>
                      <span className="mt-1 hidden text-xs text-gray-500 lg:block">
                        {tab.description}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-auto hidden text-sm lg:block ${activeTab === index ? "text-[#05e448]" : "text-gray-600"}`}
                    >
                      ↗
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-9 hidden border-t border-white/10 pt-6 lg:block">
                <p className="flex items-center gap-2 text-xs text-gray-400">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#05e448]"
                  />
                  Open to full-stack opportunities
                </p>
                <a
                  href="/CV_Ageng%20Puji%20Pangestu.pdf"
                  download="CV_Ageng Puji Pangestu.pdf"
                  className="mt-5 inline-flex items-center gap-3 text-sm text-white transition-colors hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
                >
                  Download resume <ArrowUpRight />
                </a>
              </div>
            </aside>

            <div
              key={selectedTab.id}
              id="about-panel"
              role="tabpanel"
              aria-labelledby={`about-tab-${selectedTab.id}`}
              tabIndex={0}
              className="min-w-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#05e448] lg:min-h-[660px]"
            >
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
              >
                {activeTab === 0 && (
                  <div>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">
                      01 / Introduction
                    </p>
                    <h3 className="max-w-xl text-[1.75rem] font-medium leading-[1.25] tracking-tight text-white sm:text-4xl">
                      From the way it looks.
                      <br />
                      <span className="text-gray-400">
                        To the way it works.
                      </span>
                    </h3>
                    <div className="mt-6 space-y-3 text-sm leading-7 text-gray-400 sm:text-[15px]">
                      <p>
                        I am a Full Stack Web Developer and a Bachelor of
                        Applied Science (D4) graduate in Informatics Engineering
                        from{" "}
                        <span className="text-gray-200">
                          State Polytechnic of Jember
                        </span>
                        .
                      </p>
                      <p>
                        I combine a strong foundation in server-side
                        architecture and databases (Laravel, MySQL) with
                        specialized expertise in Frontend Engineering and UI/UX
                        refinement (React, Tailwind CSS). By bridging robust
                        backend logic and intuitive aesthetics, I build seamless
                        end-to-end applications.
                      </p>
                      <p>
                        I am currently seeking a full-stack role where I can
                        develop scalable systems while crafting responsive,
                        visually compelling, and user-centric interfaces.
                      </p>
                    </div>

                    <dl className="my-8 grid gap-x-6 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-[auto_1fr]">
                      <div>
                        <dt className="mb-1 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                          Based in
                        </dt>
                        <dd className="text-sm text-gray-200">
                          Sidoarjo, East Java
                        </dd>
                      </div>
                      <div className="min-w-0 sm:justify-self-end">
                        <dt className="mb-1 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                          Say hello
                        </dt>
                        <dd>
                          <a
                            href="mailto:agengpujipangestu3@email.com"
                            className="inline-flex max-w-full items-center gap-2 break-all text-sm text-gray-200 transition-colors hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
                          >
                            agengpujipangestu3@email.com{" "}
                            <ArrowUpRight className="shrink-0" />
                          </a>
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="inline text-xs text-gray-500">Age </dt>
                        <dd className="inline text-xs text-gray-300">22</dd>
                      </div>
                    </dl>

                    <div className="mb-5 flex items-baseline justify-between gap-4">
                      <h4 className="text-base font-medium text-white">
                        My toolkit
                      </h4>
                      <span className="font-mono text-[10px] text-gray-500">
                        Build / Test / Design
                      </span>
                    </div>
                    <div className="space-y-5">
                      {TOOLKIT.map((category) => (
                        <div
                          key={category.label}
                          className="grid gap-2.5 sm:grid-cols-[100px_minmax(0,1fr)] sm:gap-4"
                        >
                          <p className="pt-2 text-xs leading-5 text-gray-500">
                            {category.label}
                          </p>
                          <ul
                            aria-label={category.label}
                            className="flex flex-wrap gap-2"
                          >
                            {category.tools.map(([name, icon]) => (
                              <li
                                key={name}
                                className="flex items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.025] px-2.5 py-2 text-xs text-gray-300 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                              >
                                <Image
                                  src={`/images/${icon}`}
                                  alt=""
                                  width={15}
                                  height={15}
                                  className="h-[15px] w-[15px] object-contain"
                                />
                                {name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 1 && (
                  <div>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">
                      02 / Experience
                    </p>
                    <h3 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
                      Building, designing, and supporting.
                    </h3>
                    <ol className="mt-9 space-y-9">
                      {EXPERIENCE.map((job) => (
                        <li
                          key={job.company}
                          className="relative border-l border-white/15 pl-6 sm:pl-8"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-[4px] top-1.5 h-[7px] w-[7px] rounded-full ${job.current ? "bg-[#05e448]" : "bg-gray-500"}`}
                          />
                          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px]">
                            <span className="text-[#05e448]">{job.date}</span>
                            <span
                              aria-hidden="true"
                              className="h-3 w-px bg-white/15"
                            />
                            <span className="text-gray-400">{job.type}</span>
                            {job.current && (
                              <span className="rounded border border-[#05e448]/20 px-2 py-0.5 text-[10px] text-[#05e448]">
                                Current role
                              </span>
                            )}
                          </div>
                          <h4 className="text-xl font-medium text-white">
                            {job.company}
                          </h4>
                          <p className="mt-1 text-sm text-gray-300">
                            {job.role}
                          </p>
                          {job.location && (
                            <p className="mt-2 text-xs leading-5 text-gray-500">
                              {job.location}
                            </p>
                          )}
                          <p className="mt-4 text-sm leading-7 text-gray-400">
                            {job.description}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {job.contributions.map((contribution) => (
                              <li
                                key={contribution}
                                className="flex gap-3 text-sm leading-6 text-gray-400"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-px w-2 shrink-0 bg-gray-600"
                                />
                                {contribution}
                              </li>
                            ))}
                          </ul>
                          {job.tools && (
                            <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-6 text-gray-400">
                              <span className="text-gray-300">
                                Stack & tools:{" "}
                              </span>
                              {job.tools.join(" · ")}
                            </p>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === 2 && (
                  <div>
                    <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">
                      03 / Certificates
                    </p>
                    <h3 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
                      Always a work in progress.
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      Selected certifications in development and design. Select
                      one to view the certificate.
                    </p>
                    <div className="mt-8 space-y-3">
                      {CERTIFICATES.map((certificate) => (
                        <CertificateCard
                          key={certificate.title}
                          {...certificate}
                        />
                      ))}
                    </div>
                    <a
                      href="https://www.linkedin.com/in/ageng-puji-pangestu-1850a3235/details/certifications/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-3 border-b border-white/20 pb-2 text-sm text-gray-300 transition-colors hover:border-[#05e448] hover:text-[#05e448] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05e448]"
                    >
                      More on LinkedIn <ArrowUpRight />
                    </a>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
