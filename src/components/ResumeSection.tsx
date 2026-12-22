"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText, Info, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

interface ResumeSectionProps {
  hasResumePdf: boolean;
}

export function ResumeSection({ hasResumePdf }: ResumeSectionProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Resume"
          title="Curriculum Vitae"
          description="Download or preview my latest resume with complete academic details, technical stack, and project summaries."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/15 text-violet-400">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {profile.name} — Resume (PDF)
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {profile.title} · {profile.location}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  Configured path: <code>{profile.resumePdfPath}</code>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {hasResumePdf ? (
                <>
                  <button
                    type="button"
                    onClick={() => setShowPreview((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-violet-500/40"
                  >
                    {showPreview ? (
                      <>
                        <X className="h-4 w-4" />
                        Hide Preview
                      </>
                    ) : (
                      <>
                        <Eye className="h-4 w-4 text-violet-400" />
                        Preview Resume
                      </>
                    )}
                  </button>

                  <a
                    href={profile.resumePdfPath}
                    download
                    className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:bg-violet-500"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-300 light:text-amber-800">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>
                    Place your PDF at{" "}
                    <code className="font-mono font-semibold">
                      public{profile.resumePdfPath}
                    </code>{" "}
                    to enable instant download &amp; preview.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Inline PDF Preview */}
          {hasResumePdf && showPreview ? (
            <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
              <iframe
                src={profile.resumePdfPath}
                title={`${profile.name} Resume Preview`}
                className="h-[640px] w-full"
              />
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
