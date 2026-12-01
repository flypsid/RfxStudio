import {
  ArrowRight,
  Building2,
  FileSearch,
  HeartHandshake,
  LucideIcon,
  Monitor,
  Plane,
  TrendingUp,
} from "lucide-react";
import { useTranslations } from "@/src/lib/i18n";

type SolutionKey =
  | "olvane"
  | "resumeiq"
  | "visiboost"
  | "hbc"
  | "addese"
  | "viralis";

interface SolutionItem {
  key: SolutionKey;
  href: string;
  icon: LucideIcon;
}

const solutionItems: ReadonlyArray<SolutionItem> = [
  {
    key: "olvane",
    href: "https://olvane.pro/",
    icon: Plane,
  },
  {
    key: "resumeiq",
    href: "https://resume.rfx.lat/",
    icon: FileSearch,
  },
  {
    key: "visiboost",
    href: "https://visiboost.pro/",
    icon: Monitor,
  },
  {
    key: "hbc",
    href: "https://www.hbc-groups.com/",
    icon: Building2,
  },
  {
    key: "addese",
    href: "https://addese.org/",
    icon: HeartHandshake,
  },
  {
    key: "viralis",
    href: "https://viralis.media/",
    icon: TrendingUp,
  },
];

export default function Solutions() {
  const t = useTranslations("Solutions");

  return (
    <section id="solutions" className="bg-slate-50 py-12 md:py-24">
      <div className="mx-auto max-w-[1180px] px-4 md:px-0">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
            {t("badge")}
          </div>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
            {t("title")} <br />
            <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              {t("titleHighlight")}
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-slate-600">{t("description")}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutionItems.map(({ key, href, icon: Icon }) => (
            <div
              key={key}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-emerald-200"
            >
              <div className="pointer-events-none absolute right-0 top-0 p-6 opacity-5 transition-opacity group-hover:opacity-10">
                <Icon className="h-24 w-24 text-emerald-600" />
              </div>

              <div>
                <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-emerald-50 p-3 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mb-2 text-xl font-bold text-slate-900">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {t(`items.${key}.description`)}
                </p>
              </div>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex translate-y-0 items-center gap-2 text-sm font-medium text-emerald-600 opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
              >
                {t("discover")} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
