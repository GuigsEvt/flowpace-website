"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Trash2, FileSearch, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionContainer } from "@/components/section-container";
import { cn } from "@/lib/utils";

const projects = [
  {
    icon: FileSearch,
    title: "Steno ASR",
    description:
      "French speech recognition built on EmbeddingGemma 2. Transcription with capitalization and punctuation in a single pass, faster than real-time on a standard laptop.",
    status: "Live" as const,
    href: "https://github.com/GuigsEvt/steno-asr",
    site: "https://steno.flowpace.ai",
    image: "/projects/steno-asr.jpg",
    tags: ["PyTorch", "ASR", "French", "CTC"],
  },
  {
    icon: Mic,
    title: "Hush",
    description:
      "Free, local dictation for macOS. Hold fn, speak, release: the text lands wherever your cursor is. Runs 100% on your Mac with Parakeet, Cohere or Whisper. No account, no quota, no cloud.",
    status: "Live" as const,
    href: "https://github.com/GuigsEvt/whisper-dictate",
    site: "https://hush.flowpace.ai",
    image: "/projects/hush.jpg",
    tags: ["SwiftUI", "macOS", "Local"],
  },
  {
    icon: Trash2,
    title: "Vibe Cleaner",
    description:
      "First experimentation of full AI reverse engineering to create a desktop safety and cleaner for Mac. Pretty sure there will be no more offline paid desktop apps in the future.",
    status: "Coming Soon" as const,
    href: null,
    site: null,
    image: "/projects/vibe-cleaner.jpg",
    tags: ["macOS", "Python", "CLI"],
  },
];

const statusStyles = {
  Live: "bg-green-500/15 text-green-400 border border-green-500/20",
  "Coming Soon": "bg-amber-500/15 text-amber-400 border border-amber-500/20",
};

/** Scroll state of the track: which arrows apply and which card is first in view. */
function useCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ canPrev: false, canNext: false, index: 0 });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth;
    setState({
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      index: Math.round(el.scrollLeft / step),
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update]);

  const scrollTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return { track, ...state, scrollTo, scrollBy };
}

export function OpenSourceSection() {
  const { track, canPrev, canNext, index, scrollTo, scrollBy } = useCarousel();
  const scrollable = canPrev || canNext;

  return (
    <SectionContainer pill="Open Source">
      <div id="projects" className="scroll-mt-20" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-heading">What I&apos;m shipping</h2>
          <p className="text-body mt-4 max-w-2xl">
            Tools I build for fun, learning, or because I needed them. All open source,
            all free to use and fork.
          </p>
        </div>
        {scrollable && (
          <div className="flex gap-2">
            {([[-1, ChevronLeft, canPrev, "Previous projects"], [1, ChevronRight, canNext, "Next projects"]] as const).map(
              ([dir, Icon, enabled, label]) => (
                <button
                  key={dir}
                  type="button"
                  aria-label={label}
                  disabled={!enabled}
                  onClick={() => scrollBy(dir)}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-body hover:text-heading hover:border-white/25 transition-colors disabled:opacity-30 disabled:pointer-events-none"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ),
            )}
          </div>
        )}
      </div>

      <div
        ref={track}
        role="region"
        aria-label="Open source projects"
        className="no-scrollbar mt-6 -mx-4 px-4 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-4"
      >
        {projects.map((project, i) => {
          const live = project.status === "Live";
          return (
            <motion.article
              key={project.title}
              className="glass-card group shrink-0 snap-start w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)] overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07]">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"
                  className={cn(
                    "object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]",
                    !live && "grayscale-[35%] opacity-80",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-background/80 backdrop-blur-md">
                  <span className={`${statusStyles[project.status]} block rounded-full px-2.5 py-0.5 text-xs font-medium`}>
                    {project.status}
                  </span>
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-lg flex items-center justify-center border",
                      live ? "bg-accent/10 border-accent/15" : "bg-white/[0.05] border-white/[0.07]",
                    )}
                  >
                    <project.icon className={cn("w-4 h-4", live ? "text-accent" : "text-muted")} />
                  </div>
                  <h3 className="font-bold text-heading text-lg">{project.title}</h3>
                </div>
                <p className="text-body mt-3 text-sm leading-relaxed flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 text-muted text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 mt-5 pt-4 border-t border-white/[0.05]">
                  {project.site && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-body hover:text-heading transition-colors border border-white/10 hover:border-white/20 rounded-lg px-3 py-1.5"
                    >
                      Live site <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors border border-accent/25 hover:border-accent/40 rounded-lg px-3 py-1.5"
                    >
                      GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-muted text-sm py-1.5">Coming soon</span>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {scrollable && (
        <div className="mt-6 flex justify-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              aria-label={`Show ${p.title}`}
              onClick={() => scrollTo(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "w-6 bg-accent" : "w-1.5 bg-white/20 hover:bg-white/40",
              )}
            />
          ))}
        </div>
      )}
    </SectionContainer>
  );
}
