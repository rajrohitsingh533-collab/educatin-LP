"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  Star,
  Users as UsersIcon,
} from "lucide-react";
import { COURSES, COURSE_CATEGORIES, type CourseCategory } from "@/lib/data";
import { useInquiry } from "@/lib/inquiry-context";
import { cn } from "@/lib/utils";

export function Courses() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CourseCategory>("All");
  const chipsRef = useRef<HTMLDivElement>(null);
  const { openInquiry } = useInquiry();

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return COURSES.filter((c) => {
      const catOk = cat === "All" || c.category === cat;
      if (!catOk) return false;
      if (!term) return true;
      return (
        c.title.toLowerCase().includes(term) ||
        c.tag.toLowerCase().includes(term) ||
        c.desc.toLowerCase().includes(term)
      );
    });
  }, [q, cat]);

  const scrollChips = (dir: 1 | -1) => {
    chipsRef.current?.scrollBy({
      left: dir * 240,
      behavior: "smooth",
    });
  };

  return (
    <section id="courses" className="section bg-white">
      <div className="container-tight">
        {/* Header */}
        <div
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
          data-reveal
        >
          <div className="max-w-2xl">
            <h2 className="section-title">
              All{" "}
              <span className="relative inline-block">
                <span className="text-brand-700">Courses</span>
                <svg
                  viewBox="0 0 120 10"
                  className="absolute -bottom-1.5 left-0 h-2 w-full text-brand-500"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M3 6 Q 30 1 60 4 T 117 4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              of Educatin
            </h2>
            <p className="mt-3 text-ink-600">
              Curated by toppers. Delivered by experts. Built on a relentless
              feedback loop of tests, mentorship and revision.
            </p>
          </div>

          <div className="flex w-full items-center gap-2 rounded-2xl bg-mint-50 px-4 py-2.5 ring-1 ring-mint-200 sm:w-auto sm:min-w-[320px]">
            <Search className="h-4 w-4 text-ink-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search your course"
              className="w-full bg-transparent text-sm placeholder-ink-400 focus:outline-none"
              aria-label="Search courses"
            />
            <button
              type="button"
              aria-label="Search"
              className="grid h-8 w-8 place-items-center rounded-xl bg-brand-600 text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category chips */}
        <div className="relative mt-10 rounded-2xl bg-mint-50 p-2 ring-1 ring-mint-200">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => scrollChips(-1)}
            className="absolute -left-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white shadow-soft ring-1 ring-mint-200 hover:bg-mint-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div
            ref={chipsRef}
            className="scrollbar-hide flex gap-2 overflow-x-auto px-6"
          >
            {COURSE_CATEGORIES.map((c) => {
              const active = c === cat;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={cn(
                    "whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold transition",
                    active
                      ? "border-2 border-brand-600 bg-white text-brand-700"
                      : "border-2 border-transparent bg-white text-ink-700 hover:text-brand-700",
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => scrollChips(1)}
            className="absolute -right-3 top-1/2 z-10 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white shadow-soft ring-1 ring-mint-200 hover:bg-mint-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <article
              key={c.slug}
              data-reveal
              data-reveal-delay={i * 50}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mint-100">
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 380px, 90vw"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-700 ring-1 ring-mint-200">
                  {c.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Image
                      src={c.instructorPhoto}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover ring-2 ring-mint-100"
                    />
                    <span className="text-xs font-semibold text-ink-700">
                      {c.instructor}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint-50 px-2 py-1 text-[11px] font-bold text-brand-700 ring-1 ring-mint-200">
                    <Star className="h-3 w-3 fill-brand-600 text-brand-600" />
                    {c.rating}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold leading-tight text-ink-900">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  {c.desc}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-600">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-brand-600" />
                    {c.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-brand-600" />
                    {c.lectures}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UsersIcon className="h-3.5 w-3.5 text-brand-600" />
                    {c.students}
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-mint-100 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry("course", { course: c.title })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:gap-2.5"
                  >
                    Enrol now
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openInquiry("course", { course: c.title })
                    }
                    className="rounded-lg bg-mint-50 px-3 py-1.5 text-xs font-bold text-brand-700 ring-1 ring-mint-200 transition hover:bg-mint-100"
                  >
                    Brochure
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 rounded-3xl bg-mint-50 py-12 text-center text-sm text-ink-600 ring-1 ring-mint-200">
            No courses matched{" "}
            <span className="font-bold">“{q || cat}”</span>. Try a different
            category or keyword.
          </div>
        )}
      </div>
    </section>
  );
}
