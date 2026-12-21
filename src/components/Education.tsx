"use client";

import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { certifications, education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Credentials"
          title="Academic Foundation & Certifications"
          description="Grounded in Computer Science Engineering with an AI & Machine Learning specialization, complemented by industry-recognized coursework."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`glass-card rounded-2xl p-6 ${
                  edu.primary
                    ? "border-indigo-500/35 bg-gradient-to-br from-indigo-500/10 via-[var(--bg-card)] to-transparent"
                    : ""
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)] sm:text-lg">
                        {edu.degree}
                      </h3>
                      {edu.specialization ? (
                        <p className="mt-0.5 text-sm font-medium text-indigo-400 light:text-indigo-600">
                          {edu.specialization}
                        </p>
                      ) : null}
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400 light:text-emerald-700">
                    {edu.score}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {edu.location}
                  </span>
                </div>

                {edu.highlights && edu.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Certifications
                </h3>
              </div>

              <div className="space-y-3.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-400 light:text-indigo-600">
                        {cert.type}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
