"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Unable to send message right now. Please reach out directly via email."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message || "Your message has been sent. Thank you for reaching out!"
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please reach out directly via email."
      );
    }
  };

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    form.message
      ? `Hi Rakesh,\n\n${form.message}\n\nBest,\n${form.name || ""}`
      : ""
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect"
          description="Open to entry-level roles, internships, and collaborative projects in Python Development, Data Analytics, and AI/ML."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${profile.email}`}
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Email
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {profile.email}
                </p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/vallepu-rakesh"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-400">
                <Linkedin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  LinkedIn
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  linkedin.com/in/vallepu-rakesh
                </p>
              </div>
            </a>

            <a
              href="https://github.com/Rakesh5922"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)]">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  GitHub
                </p>
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  github.com/Rakesh5922
                </p>
              </div>
            </a>

            <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Location
                </p>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {profile.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-indigo-500 focus:outline-none"
                />
                {errors.name ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-indigo-500 focus:outline-none"
                />
                {errors.email ? (
                  <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="Opportunity / Project Collaboration"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-indigo-500 focus:outline-none"
              />
              {errors.subject ? (
                <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
              ) : null}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-indigo-500 focus:outline-none"
              />
              {errors.message ? (
                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
              ) : null}
            </div>

            {status === "success" ? (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-300 light:text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            ) : null}

            {status === "error" ? (
              <div className="mt-5 space-y-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300 light:text-rose-800">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
                <a
                  href={mailtoFallback}
                  className="inline-block font-semibold underline hover:opacity-80"
                >
                  Open in your email client instead →
                </a>
              </div>
            ) : null}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
