"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Mail, Lock, Bell, Info, Settings, ArrowRight, ChevronRight, Check } from 'lucide-react';
import Reveal from "@/components/Reveal";
import { fadeInUp } from "@/lib/motion";
import { cn } from "@/lib/utils";

const UPDATE_URL = "https://acollins0050.wixstudio.com/my-site";

type LinkItem = { key: string; label: string; description: string; href: string };
type PointItem = { title: string; description: string };
type ValueItem = { title: string; description: string };

const LINK_ICONS: Record<string, typeof Mail> = {
  update: Mail,
  security: Lock,
  notifications: Bell,
  help: Info,
  support: Settings,
};

export default function HomePage() {
  const t = useTranslations();

  const linkItems = (
    Array.isArray(t.raw("links.items")) ? t.raw("links.items") : []
  ) as LinkItem[];

  const accountPoints = (
    Array.isArray(t.raw("accountSettings.points")) ? t.raw("accountSettings.points") : []
  ) as PointItem[];

  const valueItems = (
    Array.isArray(t.raw("values.items")) ? t.raw("values.items") : []
  ) as ValueItem[];

  return (
    <main className="flex flex-col">
      {/* Hero */}
      <Reveal>
        <section id="hero" className="relative overflow-hidden bg-mesh py-24 md:py-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="glass-strong flex h-28 w-28 items-center justify-center overflow-hidden rounded-full shadow-glow ring-2 ring-primary/30"
            >
              <Image
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/b4dbe7391e71404fada3da386b3bfff8.jpg"
                alt={t("hero.profileAlt")}
                width={112}
                height={112}
                className="h-full w-full object-cover"
              />
            </motion.div>

            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
              {t("hero.handle")}
            </span>

            <h1 className="text-balance font-display text-4xl font-semibold tracking-tight text-gradient md:text-6xl">
              {t("hero.title")}
            </h1>

            <p className="max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
              {t("hero.subtitle")}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={UPDATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
              >
                {t("hero.primaryCta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#account-settings"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
              >
                {t("hero.secondaryCta")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Account settings */}
      <Reveal>
        <section id="account-settings" className="bg-background py-20 md:py-28">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-2 md:items-center">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("accountSettings.eyebrow")}
              </span>
              <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {t("accountSettings.title")}
              </h2>
              <p className="max-w-lg text-pretty leading-relaxed text-muted-foreground">
                {t("accountSettings.description")}
              </p>
            </div>

            <div className="surface-elevated flex flex-col gap-5 rounded-lg border border-border bg-card p-6">
              {accountPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-medium text-card-foreground">{point.title}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Linktree-style quick links */}
      <Reveal>
        <section id="links" className="bg-muted/30 py-20 md:py-28">
          <div className="mx-auto max-w-xl px-6">
            <div className="mb-10 flex flex-col items-center gap-3 text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("links.eyebrow")}
              </span>
              <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {t("links.title")}
              </h2>
              <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
                {t("links.subtitle")}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {linkItems.map((item) => {
                const Icon = LINK_ICONS[item.key] ?? Mail;
                const isExternal = item.href.startsWith("http");
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      "glass surface-elevated flex items-center gap-4 rounded-lg border border-border px-5 py-4 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none",
                      item.key === "update" && "ring-1 ring-primary/40"
                    )}
                  >
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="flex-1 text-left">
                      <span className="block font-medium text-foreground">{item.label}</span>
                      <span className="block text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                    <ChevronRight className="h-5 w-5 flex-none text-muted-foreground" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Value props */}
      <Reveal>
        <section id="values" className="bg-background py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-12 flex flex-col items-center gap-3 text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("values.eyebrow")}
              </span>
              <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {t("values.title")}
              </h2>
              <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {t("values.subtitle")}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {valueItems.map((value, i) => (
                <div
                  key={i}
                  className="surface-elevated flex flex-col gap-3 rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-card-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final CTA */}
      <Reveal>
        <section id="cta" className="bg-gradient-brand py-20 text-primary-foreground md:py-28">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/80">
              {t("cta.eyebrow")}
            </span>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-tight text-primary-foreground md:text-4xl">
              {t("cta.title")}
            </h2>
            <p className="max-w-lg text-pretty leading-relaxed text-primary-foreground/80">
              {t("cta.subtitle")}
            </p>
            <a
              href={UPDATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-strong inline-flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
            >
              {t("cta.button")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </Reveal>
    </main>
  );
}