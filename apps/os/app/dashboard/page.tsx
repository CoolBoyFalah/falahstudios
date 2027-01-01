"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "../../components/icons";
import { Avatar, cx, ErrorState, ListSkeleton, Panel, PanelHeader, Skeleton, StatusPill } from "../../components/ui";
import { tzOffset } from "../../lib/api";
import { usePreferences, type MessageKey } from "../../lib/i18n";
import { getClient } from "../../lib/session";
import type { DashboardData } from "../../lib/types";
import { useResource } from "../../lib/useResource";

function greetingKey(): MessageKey {
  const hour = new Date().getHours();
  return hour < 12 ? "overview.morning" : hour < 18 ? "overview.afternoon" : "overview.evening";
}

function Metric({ label, value, detail, icon, loading, accent }: { label: string; value: string; detail?: string; icon: React.ReactNode; loading: boolean; accent?: boolean }) {
  return (
    <Panel as="div" className="os-panel-hover relative p-5">
      <div className="relative flex items-start justify-between">
        <p className="text-xs text-muted">{label}</p>
        <span className="flex h-8 w-8 items-center justify-center border border-line text-accent">{icon}</span>
      </div>
      {loading ? (
        <Skeleton className="mt-6 h-8 w-28" />
      ) : (
        <p className={cx("os-metric relative mt-6 text-4xl font-bold", accent && "text-accent")}>{value}</p>
      )}
      <p className="relative mt-2 h-4 text-xs text-faint">{loading ? "" : detail}</p>
    </Panel>
  );
}

export default function Overview() {
  const { t, money, number, date, relative } = usePreferences();
  const [clientName, setClientName] = useState("");
  const { data, error, loading, reload } = useResource<DashboardData>(`/business/dashboard?tzOffset=${tzOffset()}`);

  useEffect(() => {
    const sync = () => setClientName(getClient()?.name || "");
    sync();
    window.addEventListener("falah:client", sync);
    return () => window.removeEventListener("falah:client", sync);
  }, []);

  const m = data?.metrics;
  const isLoading = loading && !data;

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-2 sm:pb-12">
        <div className="relative animate-fade-up">
          <p className="os-kicker">{t("overview.kicker")} · {date(new Date(), "weekday")}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.3] tracking-[-0.03em] sm:text-6xl sm:leading-[1.12]">
            {t(greetingKey())} {clientName && <span className="os-mark">{clientName}</span>}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{t("overview.subtitle")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/dashboard/orders?new=1" className="os-button inline-flex h-11 items-center gap-2 rounded-xl px-5 text-[13px] font-semibold">
              <Icon.Plus size={16} />{t("overview.newOrder")}
            </Link>
            <Link href="/dashboard/bookings?new=1" className="os-quiet-button inline-flex h-11 items-center gap-2 rounded-xl px-5 text-[13px] font-semibold">
              <Icon.Calendar size={16} />{t("overview.newBooking")}
            </Link>
            <Link href="/dashboard/website" className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-[13px] font-medium text-muted transition hover:text-fg">
              {t("overview.manageWebsite")}<Icon.Arrow size={15} />
            </Link>
          </div>
        </div>
      </section>

      {error && !data ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <>
          {m && m.pendingOrders > 0 && (
            <Link href="/dashboard/orders?status=pending" className="mb-5 flex animate-fade-up items-center gap-3 rounded-2xl border-2 border-accent bg-surface px-5 py-4 text-sm transition hover:bg-raised">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <span className="flex-1">{m.pendingOrders === 1 ? t("overview.pendingBannerOne") : t("overview.pendingBanner", { n: number(m.pendingOrders) })}</span>
              <span className="flex items-center gap-1 text-xs font-semibold text-accent-text">{t("overview.review")}<Icon.Arrow size={14} /></span>
            </Link>
          )}

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric loading={isLoading} accent label={t("overview.revenue30")} value={money(m?.revenue30d || 0)} detail={t("overview.revenueAll", { value: money(m?.revenue || 0) })} icon={<Icon.TrendUp size={16} />} />
            <Metric loading={isLoading} label={t("overview.ordersToday")} value={number(m?.ordersToday || 0)} detail={t("overview.vsYesterday", { n: number(m?.ordersYesterday || 0) })} icon={<Icon.Bag size={16} />} />
            <Metric loading={isLoading} label={t("overview.customers")} value={number(m?.customers || 0)} detail={t("overview.newCustomers", { n: number(m?.newCustomers30d || 0) })} icon={<Icon.Users size={16} />} />
            <Metric loading={isLoading} label={t("overview.bookingsToday")} value={number(m?.bookingsToday || 0)} detail={t("overview.upcomingLabel")} icon={<Icon.Calendar size={16} />} />
          </section>

          <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <Panel className="p-6">
              <PanelHeader
                kicker={t("overview.recent")}
                title={t("overview.latestOrders")}
                action={<Link href="/dashboard/orders" className="os-quiet-button rounded-lg px-3 py-2 text-xs font-semibold">{t("common.viewAll")}</Link>}
              />
              <div className="mt-5">
                {isLoading ? (
                  <ListSkeleton />
                ) : data?.recentOrders.length ? (
                  <ul className="divide-y divide-line/60">
                    {data.recentOrders.map((order) => (
                      <li key={order._id} className="flex items-center justify-between gap-4 py-3.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <Avatar name={order.customerName} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium">{order.customerName}</p>
                            <p className="mt-0.5 truncate text-xs text-faint">{relative(order.createdAt)} · {order.items.map((i) => i.name).join(", ")}</p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="hidden sm:inline"><StatusPill status={order.status} /></span>
                          <p className="text-sm font-semibold tabular-nums">{money(order.total, order.currency)}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-line bg-bg/40 text-center">
                    <Icon.Spark className="text-accent-text" />
                    <p className="mt-3 text-sm">{t("overview.noOrders")}</p>
                    <p className="mt-1 text-xs text-faint">{t("overview.noOrdersHint")}</p>
                  </div>
                )}
              </div>
            </Panel>

            <div className="grid grid-cols-1 content-start gap-5">
              <Panel className="p-6">
                <PanelHeader
                  kicker={t("overview.upcoming")}
                  title={t("overview.nextBookings")}
                  action={<Link href="/dashboard/bookings" className="os-quiet-button rounded-lg px-3 py-2 text-xs font-semibold">{t("common.viewAll")}</Link>}
                />
                <div className="mt-4">
                  {isLoading ? (
                    <ListSkeleton rows={2} />
                  ) : data?.upcomingBookings.length ? (
                    <ul className="space-y-2">
                      {data.upcomingBookings.map((booking) => (
                        <li key={booking._id} className="flex items-center gap-3 rounded-xl border border-line/70 bg-bg/30 p-3">
                          <div className="flex w-12 shrink-0 flex-col items-center bg-accent py-1.5 text-ink">
                            <span className="text-xs font-medium">{date(booking.scheduledFor, "month")}</span>
                            <span className="text-lg font-semibold leading-none">{date(booking.scheduledFor, "day")}</span>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{booking.service}</p>
                            <p className="mt-0.5 truncate text-xs text-faint">{booking.customerName} · {date(booking.scheduledFor, "time")}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="rounded-xl border border-dashed border-line py-8 text-center text-xs text-faint">{t("overview.noBookings")}</p>
                  )}
                </div>
              </Panel>

              <div className="bg-accent p-6 text-ink">
                <div>
                  <p className="os-kicker !text-ink">{t("nav.ai")}</p>
                  <h3 className="mt-10 text-3xl font-bold leading-tight tracking-[-0.03em]">{t("overview.aiTitle")}</h3>
                  <p className="mt-2 text-sm font-medium leading-6">{t("overview.aiBody")}</p>
                  <Link href="/dashboard/ai" className="mt-5 inline-flex items-center gap-2 bg-ink px-4 py-3 text-sm font-bold text-bone transition hover:bg-bone hover:text-ink">
                    {t("overview.aiCta")}<Icon.Arrow size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
