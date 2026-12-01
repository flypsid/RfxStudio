import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useTranslations } from "@/src/lib/i18n";

interface PartnerLogo {
  id: string;
  name: string;
  src: string;
  imgClassName: string;
}

interface KpiItem {
  value: string;
  label: string;
}

const PARTNER_LOGOS: ReadonlyArray<PartnerLogo> = [
  {
    id: "busad",
    name: "Busad",
    src: "/images/busad.png",
    imgClassName: "h-8 w-auto object-contain",
  },
  {
    id: "fiscally",
    name: "Fiscally",
    src: "/images/flogo-nobg.png",
    imgClassName: "h-8 w-auto object-contain",
  },
  {
    id: "hbc",
    name: "HBC Group",
    src: "/images/hbc.png",
    imgClassName: "h-9 w-9 rounded-full object-contain",
  },
  {
    id: "olvane",
    name: "Olvane",
    src: "/images/olvane.png",
    imgClassName: "h-8 w-auto object-contain",
  },
  {
    id: "ong",
    name: "ONG Addese",
    src: "/images/ong.png",
    imgClassName: "h-9 w-auto object-contain",
  },
  {
    id: "resumeiq",
    name: "ResumeIQ",
    src: "/images/ResumeiQ.jpg",
    imgClassName: "h-7 w-auto max-w-[116px] rounded-xs object-contain",
  },
  {
    id: "viralis",
    name: "Viralis",
    src: "/images/Viralis-nobg.png",
    imgClassName: "h-8 w-auto object-contain",
  },
  {
    id: "visiboost",
    name: "Visiboost",
    src: "/images/visiboost.png",
    imgClassName: "h-9 w-9 rounded-full object-contain",
  },
];

function KpiMetric({ value, label }: KpiItem) {
  return (
    <div className="flex flex-col items-center justify-center px-3 py-1 text-center">
      <div className="text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
        {value}
      </div>
      <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
        {label}
      </div>
    </div>
  );
}

function LogoMarquee({ title }: { title: string }) {
  const repeatedLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950 p-5 text-white shadow-xl shadow-slate-900/10 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
      </div>

      <div className="hero-marquee-wrapper hero-marquee-mask overflow-hidden py-1">
        <div className="animate-hero-marquee flex items-center gap-3.5">
          {repeatedLogos.map((logo, index) => {
            const isDuplicate = index >= PARTNER_LOGOS.length;
            return (
              <div
                key={`${logo.id}-${index}`}
                aria-hidden={isDuplicate}
                title={logo.name}
                className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/95 px-4 shadow-xs transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={logo.src}
                  alt={isDuplicate ? "" : logo.name}
                  loading="eager"
                  className={logo.imgClassName}
                />
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default function MaasuhHero() {
  const t = useTranslations("Hero");

  return (
    <div className="w-full overflow-hidden bg-[#F3F5F7]">
      <div className="mx-auto grid w-full max-w-295 grid-cols-1 items-center gap-10 px-4 py-10 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20 xl:px-0">
        {/* Left Column: Positioning & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-center space-y-7 lg:col-span-6"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-800 shadow-xs">
            <Terminal className="h-3.5 w-3.5 text-emerald-600" />
            <span>{t("badge")}</span>
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
              {t("title")}{" "}
              <span className="bg-linear-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
                {t("titleHighlight")}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t("description")}{" "}
              <span className="font-semibold text-slate-900">
                {t("descriptionHighlight")}
              </span>
              {t("descriptionEnd")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#expertise"
              className="inline-flex items-center gap-2.5 rounded-full bg-emerald-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
            >
              <span>{t("cta")}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#solutions"
              className="inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-600/50 hover:text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
            >
              <Layers className="h-4 w-4 text-emerald-700" />
              <span>{t("secondaryCta")}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Agency Bento Metrics + Infinite Partner Marquee */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-950 via-slate-900 to-emerald-950/90 p-6 text-white shadow-2xl shadow-slate-900/15 sm:p-8"
          >
            {/* Ambient radial highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
            />

            {/* Header KPI */}
            <div className="relative flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-emerald-400 shadow-inner">
                <Cpu className="h-7 w-7" />
              </div>
              <div>
                <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t("panel.projectsValue")}
                </div>
                <div className="text-sm text-slate-400">
                  {t("panel.projectsLabel")}
                </div>
              </div>
            </div>

            {/* Satisfaction Progress Bar */}
            <div className="relative mt-7 space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">
                  {t("panel.satisfactionLabel")}
                </span>
                <span className="font-semibold text-emerald-300">
                  {t("panel.satisfactionValue")}
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "98%" }}
                  transition={{ duration: 1, delay: 0.25, ease: "easeOut" }}
                  className="h-full rounded-full bg-linear-to-r from-emerald-400 via-teal-300 to-white"
                />
              </div>
            </div>

            <div className="relative my-6 h-px w-full bg-white/10" />

            {/* Sub-KPI Grid */}
            <div className="relative grid grid-cols-2 divide-x divide-white/10">
              <KpiMetric
                value={t("panel.experienceValue")}
                label={t("panel.experienceLabel")}
              />
              <KpiMetric
                value={t("panel.supportValue")}
                label={t("panel.supportLabel")}
              />
            </div>

            <div className="relative mt-5 flex justify-center border-t border-white/10 pt-5">
              <KpiMetric
                value={t("panel.clientsValue")}
                label={t("panel.clientsLabel")}
              />
            </div>

            {/* Status Badges */}
            <div className="relative mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-200">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span>{t("panel.statusActive")}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>{t("panel.statusPremium")}</span>
              </div>
            </div>
          </motion.div>

          {/* Scrolling Partner Logos */}
          <LogoMarquee title={t("trustedBy")} />
        </div>
      </div>
    </div>
  );
}
