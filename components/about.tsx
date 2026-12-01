"use client";

import * as React from "react";
import {
  Blocks,
  Bot,
  FileCheck,
  FileText,
  Globe,
  Layers,
  LucideIcon,
  MessageSquare,
  MonitorCheck,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "@/components/animated-beam";
import { useTranslations } from "@/src/lib/i18n";

type FeatureKey =
  | "innovation"
  | "security"
  | "ecosystem"
  | "support"
  | "scalability"
  | "compliance";

type ClientRequestKey =
  | "brief"
  | "specs"
  | "web"
  | "mobile"
  | "ai"
  | "infra";

interface ClientRequestItem {
  key: ClientRequestKey;
  icon: LucideIcon;
}

interface FlowNodeProps {
  className?: string;
  children: React.ReactNode;
  label: string;
  ref: React.Ref<HTMLDivElement>;
}

const featureIcons: Record<FeatureKey, LucideIcon> = {
  innovation: Bot,
  security: ShieldCheck,
  ecosystem: Layers,
  support: Users,
  scalability: TrendingUp,
  compliance: FileCheck,
};

const featureKeys: FeatureKey[] = [
  "innovation",
  "security",
  "ecosystem",
  "support",
  "scalability",
  "compliance",
];

const clientRequests: ReadonlyArray<ClientRequestItem> = [
  { key: "brief", icon: MessageSquare },
  { key: "specs", icon: FileText },
  { key: "web", icon: Globe },
  { key: "mobile", icon: Smartphone },
  { key: "ai", icon: Bot },
  { key: "infra", icon: Blocks },
];

const BEAM_CURVES: ReadonlyArray<number> = [70, 40, 12, -12, -40, -70];

function FlowNode({ className, children, label, ref }: FlowNodeProps) {
  return (
    <div
      ref={ref}
      title={label}
      className={cn(
        "relative z-10 flex size-11 items-center justify-center rounded-full border border-emerald-200/80 bg-white text-slate-700 shadow-[0_2px_8px_-2px_rgb(15_23_42/0.08),0_4px_14px_-4px_rgb(16_185_129/0.18)] transition-colors hover:border-emerald-400 hover:text-emerald-700 [&_svg]:size-4.5",
        className
      )}
    >
      {children}
      <span className="sr-only">{label}</span>
    </div>
  );
}

function ClientToRfxBeam() {
  const t = useTranslations("About.beam");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const rfxRef = React.useRef<HTMLDivElement>(null);
  const appRef = React.useRef<HTMLDivElement>(null);
  const r0 = React.useRef<HTMLDivElement>(null);
  const r1 = React.useRef<HTMLDivElement>(null);
  const r2 = React.useRef<HTMLDivElement>(null);
  const r3 = React.useRef<HTMLDivElement>(null);
  const r4 = React.useRef<HTMLDivElement>(null);
  const r5 = React.useRef<HTMLDivElement>(null);
  const requestRefs = [r0, r1, r2, r3, r4, r5];

  return (
    <div
      ref={containerRef}
      className="relative z-10 flex w-full max-w-xl items-center justify-between gap-4 px-2 py-4 sm:px-6"
    >
      {/* Left: Client Requests */}
      <div className="flex flex-col gap-3">
        {clientRequests.map(({ key, icon: Icon }, i) => (
          <FlowNode
            key={key}
            ref={requestRefs[i]}
            label={t(`tools.${key}`)}
          >
            <Icon />
          </FlowNode>
        ))}
      </div>

      {/* Center: Rfx Studio Hub */}
      <div className="flex flex-col items-center gap-2.5">
        <FlowNode
          ref={rfxRef}
          label={t("rfxLabel")}
          className="size-16 rounded-2xl border-2 border-emerald-500/35 bg-white p-2 shadow-[0_10px_30px_-6px_rgba(16,185,129,0.32)] sm:size-18"
        >
          <img
            src="/images/Rfxstudio.png"
            alt="Rfx Studio"
            className="h-full w-full object-contain"
          />
        </FlowNode>
        <span className="font-mono text-[11px] font-medium tracking-wide text-emerald-800">
          {t("rfxLabel")}
        </span>
      </div>

      {/* Right: Delivered App */}
      <div className="flex flex-col items-center gap-2.5">
        <FlowNode
          ref={appRef}
          label={t("appLabel")}
          className="size-14 rounded-2xl border-slate-800 bg-slate-950 text-emerald-400 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.35)] hover:border-emerald-500/60 hover:text-emerald-300 sm:size-16 [&_svg]:size-6"
        >
          <MonitorCheck />
        </FlowNode>
        <span className="font-mono text-[11px] font-medium tracking-wide text-slate-600">
          {t("appLabel")}
        </span>
      </div>

      {/* Beams: Client Requests -> Rfx Studio */}
      {requestRefs.map((ref, i) => (
        <AnimatedBeam
          key={clientRequests[i].key}
          containerRef={containerRef}
          fromRef={ref}
          toRef={rfxRef}
          curvature={BEAM_CURVES[i]}
          duration={3.2}
          delay={i * 0.35}
          pathColor="#059669"
          pathOpacity={0.16}
          gradientStartColor="#10b981"
          gradientStopColor="#0d9488"
        />
      ))}

      {/* Beam: Rfx Studio -> Your App */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={rfxRef}
        toRef={appRef}
        duration={3.2}
        delay={0.9}
        pathColor="#059669"
        pathOpacity={0.22}
        pathWidth={2.5}
        gradientStartColor="#10b981"
        gradientStopColor="#06b6d4"
      />
    </div>
  );
}

export default function About() {
  const t = useTranslations("About");

  return (
    <section className="overflow-hidden bg-white py-12 md:py-24">
      <div className="mx-auto max-w-295 px-4 md:px-0">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - Client Requests -> Rfx -> App Beam Animation */}
          <div className="relative flex min-h-105 w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50 p-6 sm:p-8 lg:h-145">
            <div className="absolute inset-0 bg-linear-to-br from-emerald-50 via-white to-emerald-100 opacity-80" />
            <div className="absolute left-1/2 top-1/2 h-90 w-90 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="absolute left-1/4 top-1/4 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl" />

            <ClientToRfxBeam />
          </div>

          {/* Right Side - Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              {t("badge")}
            </div>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
              {t("title")} <br />
              <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                {t("titleHighlight")}
              </span>
            </h2>

            <p className="mb-12 text-lg text-slate-600">{t("description")}</p>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {featureKeys.map((key) => {
                const Icon = featureIcons[key];
                return (
                  <div key={key} className="group flex gap-4">
                    <div className="shrink-0">
                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 transition-colors duration-300 group-hover:border-emerald-100 group-hover:bg-emerald-50">
                        <Icon className="h-6 w-6 text-slate-600 transition-colors group-hover:text-emerald-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold text-slate-900">
                        {t(`features.${key}.title`)}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-500">
                        {t(`features.${key}.description`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
