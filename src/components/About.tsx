"use client";

import { motion } from "framer-motion";
import { BarChart3, BrainCircuit, Code2, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const iconMap = {
  code: Code2,
  chart: BarChart3,
  brain: BrainCircuit,
  rocket: Rocket,
};

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Bridging Data, Code & Applied AI"
          description="A Computer Science Engineering graduate focused on building reliable Python applications, analytical pipelines, and practical machine learning systems."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs font-medium text-[var(--text-secondary)]">
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5">
                Python Development
              </span>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5">
                Data Analytics &amp; BI
              </span>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5">
                Machine Learning &amp; GenAI
              </span>
            </div>
          </motion.div>

          {/* Focus Area Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {profile.focusAreas.map((area, idx) => {
              const Icon = iconMap[area.icon];
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="glass-card group rounded-2xl p-5 transition-all hover:-translate-y-1"
                >
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-400 transition-colors group-hover:bg-violet-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {area.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
