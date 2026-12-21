"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Layers, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ProjectCategory,
  projectCategories,
  projects,
} from "@/data/projects";

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Engineering & Analytics Work"
            description="Practical applications spanning e-commerce business intelligence, vector-based movie recommendations, and LLM-powered travel planning."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const hasGithub = Boolean(project.githubUrl.trim());
            const hasLive = Boolean(project.liveUrl.trim());

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1"
              >
                {/* Cover Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${project.accentGradient}`}
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/80 px-3 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-md">
                      <Layers className="h-3 w-3 text-indigo-400" />
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-zinc-950/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-indigo-400 light:text-indigo-600">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Key Implementation Details */}
                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Verified Highlights */}
                  {project.highlights.length > 0 ? (
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3">
                      {project.highlights.map((h) => (
                        <div key={h.label} className="text-center">
                          <div className="font-mono text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            {h.value}
                          </div>
                          <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                            {h.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* Technology Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links (Honest Placeholder if URL not yet configured) */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                    {hasGithub ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/70 px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-indigo-500/40"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        GitHub Repo
                      </a>
                    ) : (
                      <span
                        title="Add your repository URL in src/data/projects.ts"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        GitHub (Add URL)
                      </span>
                    )}

                    {hasLive ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.liveLabel || "Live Demo"}
                      </a>
                    ) : (
                      <span
                        title="Add your live deployment URL in src/data/projects.ts"
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {project.liveLabel || "Live Demo"} (Add URL)
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
