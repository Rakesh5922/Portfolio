"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  LineChart,
  Server,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

const iconMap = {
  code: Code2,
  analytics: LineChart,
  chart: BarChart3,
  brain: BrainCircuit,
  server: Server,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & Core Capabilities"
          description="Organized by discipline—focused on practical technologies I actively use to build Python applications, analyze data, and develop ML workflows."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Database;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${category.accent} opacity-50 transition-opacity group-hover:opacity-80`}
                />

                <div className="relative">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/80 text-violet-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mb-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {category.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors group-hover:border-[var(--border-strong)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
