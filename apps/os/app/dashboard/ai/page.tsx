"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "../../../components/icons";
import { Button, cx, ErrorState, PageHeader, Panel, Skeleton } from "../../../components/ui";
import { api, json, tzOffset } from "../../../lib/api";
import { usePreferences } from "../../../lib/i18n";
import type { Insight, InsightData } from "../../../lib/types";

const toneStyle: Record<Insight["tone"], { ring: string; icon: React.ReactNode }> = {
  positive: { ring: "border-success/25 bg-success/10 text-success", icon: <Icon.TrendUp size={16} /> },
  neutral: { ring: "border-accent/25 bg-accent/10 text-accent-text", icon: <Icon.Spark size={16} /> },
  attention: { ring: "border-danger/25 bg-danger/10 text-danger", icon: <Icon.Alert size={16} /> },
};

/** Money-like params are formatted in the viewer's locale before interpolation. */
const MONEY_PARAMS = new Set(["current", "previous", "spent", "value"]);

export default function AiPage() {
  const { t, tx, money, number, date, relative, language } = usePreferences();
  const [data, setData] = useState<InsightData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await api<InsightData>("/business/ai/insights", { method: "POST", body: json({ tzOffset: tzOffset() }) }));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "generic");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void generate(); }, [generate]);

  const format = (insight: Insight) => {
    const params: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(insight.params)) {
      if (key === "at") params[key] = date(String(value), "datetime");
      else if (typeof value === "number") params[key] = MONEY_PARAMS.has(key) ? money(value) : number(value);
      else params[key] = value;
    }
    return {
      title: tx(`insight.${insight.key}.title`, insight.key, params),
      body: tx(`insight.${insight.key}.body`, "", params),
    };
  };

  const summary = data?.summary;

  return (
    <>
      <PageHeader
        kicker={t("ai.kicker")}
        title={t("ai.title")}
        subtitle={t("ai.subtitle")}
        actions={<Button variant="quiet" onClick={generate} loading={loading}><Icon.Refresh size={15} />{t("ai.refresh")}</Button>}
      />

      <div className="bg-accent p-6 text-ink sm:p-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{t("ai.question")}</h2>
            <p className="mt-2 text-sm font-medium">
              {loading ? t("ai.reviewing") : data ? t("ai.generated", { time: relative(data.generatedAt) }) : " "}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-[repeat(4,auto)]">
            {[
              [t("ai.summaryRevenue"), summary ? money(summary.revenue) : null],
              [t("ai.summaryOrders"), summary ? number(summary.orders) : null],
              [t("ai.summaryCustomers"), summary ? number(summary.customers) : null],
              [t("ai.summaryBookings"), summary ? number(summary.bookings) : null],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-medium">{label}</dt>
                <dd className="os-metric mt-1 text-2xl font-bold">{value ?? <span className="inline-block h-6 w-14 animate-pulse rounded bg-ink/20" />}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="mt-5" aria-live="polite" aria-busy={loading}>
        {error && !data ? (
          <ErrorState message={error} onRetry={generate} />
        ) : !data ? (
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }, (_, i) => <Panel key={i} className="p-6"><Skeleton className="h-9 w-9" /><Skeleton className="mt-4 h-4 w-48" /><Skeleton className="mt-3 h-3 w-full" /></Panel>)}
          </div>
        ) : (
          <div className={cx("grid gap-4 md:grid-cols-2", loading && "opacity-60 transition")}>
            {data.insights.map((insight) => {
              const text = format(insight);
              const style = toneStyle[insight.tone];
              return (
                <Panel key={`${insight.key}-${language}`} as="article" className={cx("animate-fade-up p-6", data.insights.length === 1 && "md:col-span-2")}>
                  <span className={cx("flex h-9 w-9 items-center justify-center rounded-xl border", style.ring)}>{style.icon}</span>
                  <h3 className="mt-4 text-base font-semibold tracking-tight">{text.title}</h3>
                  {text.body && <p className="mt-2 text-sm leading-6 text-muted">{text.body}</p>}
                </Panel>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
