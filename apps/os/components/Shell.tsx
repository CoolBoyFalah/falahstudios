"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";
import { usePreferences, type MessageKey } from "../lib/i18n";
import { getClient, getToken, signOut, updateClient, type SessionClient } from "../lib/session";
import { Icon, Logo } from "./icons";
import { cx, Selected } from "./ui";

const navigation: Array<{ key: MessageKey; href: string; icon: keyof typeof Icon }> = [
  { key: "nav.overview", href: "/dashboard", icon: "Overview" },
  { key: "nav.website", href: "/dashboard/website", icon: "Globe" },
  { key: "nav.catalog", href: "/dashboard/catalog", icon: "Tag" },
  { key: "nav.orders", href: "/dashboard/orders", icon: "Bag" },
  { key: "nav.customers", href: "/dashboard/customers", icon: "Users" },
  { key: "nav.bookings", href: "/dashboard/bookings", icon: "Calendar" },
  { key: "nav.analytics", href: "/dashboard/analytics", icon: "Chart" },
  { key: "nav.ai", href: "/dashboard/ai", icon: "Spark" },
  { key: "nav.notifications", href: "/dashboard/notifications", icon: "Bell" },
];

/** Pages fire this after reading notifications so the badge updates immediately. */
export const NOTIFICATIONS_CHANGED = "falah:notifications";

export function Preferences({ compact }: { compact?: boolean }) {
  const { t, language, setLanguage, theme, setTheme } = usePreferences();
  return (
    <div className="flex items-center gap-1 rounded-xl border border-line bg-bg p-1 text-xs font-medium">
      <button type="button" onClick={() => setLanguage(language === "en" ? "ar" : "en")} className="rounded-lg px-2.5 py-1.5 text-accent-text transition hover:bg-accent/10" aria-label={t("pref.language")}>
        {t("pref.otherLanguage")}
      </button>
      <span className="h-4 w-px bg-line" />
      {(["dark", "light"] as const).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setTheme(option)}
          aria-pressed={theme === option}
          className={cx("rounded-lg px-2.5 py-1.5 transition", theme === option ? "bg-accent text-ink" : "text-muted hover:text-accent-text", compact && "px-2")}
        >
          {t(option === "dark" ? "pref.dark" : "pref.light")}
        </button>
      ))}
    </div>
  );
}

function Brand() {
  const { t } = usePreferences();
  return (
    <Link href="/dashboard" className="flex items-center gap-3">
      <Logo />
      <span>
        <span className="os-kicker block">{t("brand.studio")}</span>
        <span className="block text-lg font-bold leading-tight tracking-tight">{t("brand.os")}</span>
      </span>
    </Link>
  );
}

function NavLinks({ pathname, unread, onNavigate }: { pathname: string; unread: number; onNavigate?: () => void }) {
  const { t, number } = usePreferences();
  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));

  const link = (item: (typeof navigation)[number] | { key: MessageKey; href: string; icon: keyof typeof Icon }) => {
    const active = isActive(item.href);
    const ItemIcon = Icon[item.icon];
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cx(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
          active ? "bg-surface font-bold text-fg" : "text-muted hover:bg-fg/5 hover:text-fg"
        )}
      >
        {active && <Selected />}
        <ItemIcon size={17} className={active ? "text-accent" : "text-faint transition group-hover:text-fg"} />
        <span>{t(item.key)}</span>
        {item.href === "/dashboard/notifications" && unread > 0 && (
          <span className="ms-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-ink">{number(unread > 99 ? 99 : unread)}</span>
        )}
      </Link>
    );
  };

  return (
    <nav className="flex flex-1 flex-col">
      <p className="os-kicker px-3 pb-3">{t("nav.workspace")}</p>
      <div className="space-y-1">{navigation.map(link)}</div>
      <div className="mt-auto pt-6">{link({ key: "nav.settings", href: "/dashboard/settings", icon: "Settings" })}</div>
    </nav>
  );
}

function Account({ client }: { client: SessionClient | null }) {
  const { t } = usePreferences();
  return (
    <div className="mt-3 flex items-center gap-3 rounded-xl border border-line/80 bg-bg/30 p-2.5">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-bold text-ink">{(client?.name || "·").slice(0, 1).toUpperCase()}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium">{client?.name || "…"}</span>
        <span className="block truncate text-xs text-faint">{client?.clientCode}</span>
      </span>
      <button type="button" onClick={signOut} aria-label={t("auth.signOut")} title={t("auth.signOut")} className="rounded-lg p-1.5 text-faint transition hover:bg-fg/5 hover:text-fg">
        <Icon.Logout size={16} />
      </button>
    </div>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t, setCurrency } = usePreferences();
  const [ready, setReady] = useState(false);
  const [client, setClient] = useState<SessionClient | null>(null);
  const [unread, setUnread] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const refresh = useCallback(() => {
    api<{ client: SessionClient; unreadNotifications: number }>("/business/me")
      .then((me) => {
        setUnread(me.unreadNotifications);
        if (Boolean(me.client.isDemo) !== Boolean(getClient()?.isDemo)) updateClient({ isDemo: Boolean(me.client.isDemo) });
        if (me.client.currency) setCurrency(me.client.currency);
      })
      .catch(() => undefined);
  }, [setCurrency]);

  // Auth guard: no token means straight back to sign-in.
  useEffect(() => {
    if (!getToken()) {
      window.location.replace("/");
      return;
    }
    const saved = getClient();
    setClient(saved);
    if (saved?.currency) setCurrency(saved.currency);
    setReady(true);
    const syncClient = () => setClient(getClient());
    window.addEventListener("falah:client", syncClient);
    window.addEventListener(NOTIFICATIONS_CHANGED, refresh);
    return () => {
      window.removeEventListener("falah:client", syncClient);
      window.removeEventListener(NOTIFICATIONS_CHANGED, refresh);
    };
  }, [refresh, setCurrency]);

  useEffect(() => {
    if (!ready) return;
    refresh();
    setMenuOpen(false);
  }, [pathname, ready, refresh]);

  useEffect(() => {
    if (!ready) return;
    const timer = setInterval(refresh, 60_000);
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => { clearInterval(timer); window.removeEventListener("focus", onFocus); };
  }, [ready, refresh]);

  if (!ready) {
    return <div className="os-shell min-h-screen" />;
  }

  return (
    <div className="os-shell min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-72 flex-col border-e border-line bg-bg px-4 py-5 lg:flex">
        <div className="px-2 py-2"><Brand /></div>
        <div className="-mx-2 mt-7 flex flex-1 flex-col overflow-y-auto px-2 pb-2">
          <NavLinks pathname={pathname} unread={unread} />
        </div>
        <div className="border-t border-line pt-4">
          <Preferences />
          <Account client={client} />
          <p className="os-kicker mt-4 px-1">{t("brand.version")}</p>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-bg px-4 py-3 lg:hidden">
        <Brand />
        <div className="flex items-center gap-1">
          <Link href="/dashboard/notifications" aria-label={t("nav.notifications")} className="relative rounded-lg p-2 text-muted hover:text-fg">
            <Icon.Bell />
            {unread > 0 && <span className="absolute end-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />}
          </Link>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label={t("nav.menu")} aria-expanded={menuOpen} className="rounded-lg p-2 text-muted hover:text-fg">
            <Icon.Menu />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <button type="button" aria-label={t("nav.close")} onClick={() => setMenuOpen(false)} className="absolute inset-0 bg-bg/80" />
          <div style={{ ["--slide-from" as string]: document.documentElement.dir === "rtl" ? "100%" : "-100%" }} className="absolute inset-y-0 start-0 flex w-[82%] max-w-xs animate-slide-in flex-col border-e-2 border-accent bg-bg px-4 py-5">
            <div className="mb-6 flex items-center justify-between">
              <Brand />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label={t("nav.close")} className="rounded-lg p-2 text-muted hover:text-fg"><Icon.Close /></button>
            </div>
            <div className="-mx-2 flex flex-1 flex-col overflow-y-auto px-2 pb-2">
              <NavLinks pathname={pathname} unread={unread} onNavigate={() => setMenuOpen(false)} />
            </div>
            <div className="border-t border-line pt-4">
              <Preferences compact />
              <Account client={client} />
            </div>
          </div>
        </div>
      )}

      <div className="lg:ps-72">
        {client?.isDemo && (
          <div className="z-20 border-b border-line bg-surface lg:sticky lg:top-0">
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-8 lg:px-10">
              <p className="flex items-center gap-2 text-sm text-fg">
                <span className="h-2.5 w-2.5 shrink-0 bg-accent" aria-hidden />{t("demo.banner")}
              </p>
              <a
                href="mailto:contact.falahstudios@gmail.com?subject=Falah%20OS%20for%20my%20business"
                className="os-button inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
              >
                {t("demo.cta")}<Icon.Arrow size={13} />
              </a>
            </div>
          </div>
        )}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
