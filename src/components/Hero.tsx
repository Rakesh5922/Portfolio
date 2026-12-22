"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Braces,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";

interface HeroProps {
  hasResumePdf: boolean;
}

const floatingSymbols = [
  { label: "Python", icon: Terminal, pos: "top-24 left-[6%]", delay: 0 },
  { label: "SQL", icon: Database, pos: "top-36 right-[8%]", delay: 0.8 },
  { label: "AI & ML", icon: Sparkles, pos: "bottom-24 left-[10%]", delay: 1.5 },
  { label: "APIs", icon: Braces, pos: "bottom-20 right-[12%]", delay: 2.1 },
];

export function Hero({ hasResumePdf }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const primarySocials = profile.socials.filter(
    (s) => s.icon === "github" || s.icon === "linkedin" || s.icon === "mail"
  );

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle Animated Gradient & Grid Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-pink-500/10 blur-[120px]" />

      {/* Subtle Floating Technology Symbols (desktop only) */}
      <div className="pointer-events-none hidden lg:block">
        {floatingSymbols.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: [0.35, 0.7, 0.35],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: item.delay,
                ease: "easeInOut",
              }}
              className={`absolute ${item.pos} flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-muted)] backdrop-blur-md`}
            >
              <Icon className="h-3.5 w-3.5 text-violet-400" />
              <span>{item.label}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Narrative & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            {/* Availability Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400 light:text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                {profile.displayName}.
              </span>
            </h1>

            {/* Animated Professional Headline */}
            <div className="mt-4 flex h-10 items-center gap-2.5 sm:h-12">
              <span className="font-mono text-sm text-[var(--text-muted)] sm:text-base">
                &gt;_
              </span>
              <div className="relative h-full flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={profile.roles[roleIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.32, ease: "easeOut" }}
                    className="font-mono text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                  >
                    {profile.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Introduction */}
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:bg-violet-500"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {hasResumePdf ? (
                <a
                  href={profile.resumePdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-violet-500/40"
                >
                  <Download className="h-4 w-4 text-violet-400" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-violet-500/40"
                >
                  <Download className="h-4 w-4 text-violet-400" />
                  Download Resume
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Social Media Icons & Location */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex items-center gap-2.5">
                {primarySocials.map((social) => {
                  const Icon =
                    social.icon === "github"
                      ? Github
                      : social.icon === "linkedin"
                        ? Linkedin
                        : Mail;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.icon === "mail" ? undefined : "_blank"}
                      rel={
                        social.icon === "mail"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-[var(--text-primary)]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>

              <span className="hidden h-5 w-px bg-[var(--border-subtle)] sm:inline-block" />

              <div className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-pink-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Visual Placeholder & Quick Spec Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-2xl p-6 shadow-2xl">
              <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-pink-500/15 blur-3xl" />

              {/* Profile Image or Minimalist Monogram Placeholder */}
              <div
                className={`relative mx-auto flex max-w-[260px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-violet-500/15 via-[var(--bg-secondary)] to-pink-500/10 sm:max-w-[280px] ${
                  profile.avatarImage ? "" : "aspect-square"
                }`}
              >
                {profile.avatarImage ? (
                  <Image
                    src={profile.avatarImage}
                    alt={`${profile.name} profile photo`}
                    width={1199}
                    height={1135}
                    sizes="(max-width: 640px) 260px, 280px"
                    className="block h-auto w-full"
                    priority
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/25 to-pink-500/20 font-mono text-3xl font-bold tracking-tight text-[var(--text-primary)] shadow-inner">
                      {profile.initials}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                      {profile.name}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      B.Tech CSE (AI &amp; ML)
                    </p>
                  </div>
                )}
              </div>

              {/* Clean Developer Spec Summary */}
              <div className="mt-6 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-4 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Degree</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    B.Tech CSE (AI &amp; ML)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Core Stack</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    Python · SQL · Power BI
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">ML &amp; AI</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    Scikit-learn · LangChain
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Base</span>
                  <span className="font-medium text-pink-400">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
