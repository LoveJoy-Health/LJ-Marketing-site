"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { LoveJoyLogo } from "@/components/LoveJoyLogo";
import {
  megaMenus,
  type MegaMenu,
  type MegaMenuItem,
} from "@/lib/navigation";
import { isExternalHref, isNavyHeroPage, siteConfig } from "@/lib/site";

type SiteHeaderProps = {
  /** `standalone` (default) is the sticky full-width bar sitewide; `embedded` is for in-hero use if needed. */
  variant?: "embedded" | "standalone";
};

function NavAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

function hrefMatchLength(pathname: string, href: string): number {
  if (isExternalHref(href)) return 0;
  const pathOnly = href.split("#")[0] || "/";
  if (pathOnly === "/") return 0;
  if (pathname === pathOnly || pathname.startsWith(`${pathOnly}/`)) {
    return pathOnly.length;
  }
  return 0;
}

function menuMatchScore(pathname: string, menu: MegaMenu): number {
  return menu.groups.reduce((best, group) => {
    const groupBest = group.items.reduce(
      (itemBest, item) => Math.max(itemBest, hrefMatchLength(pathname, item.href)),
      0,
    );
    return Math.max(best, groupBest);
  }, 0);
}

function menuIsActive(pathname: string, menu: MegaMenu): boolean {
  const score = menuMatchScore(pathname, menu);
  if (score === 0) return false;
  const best = megaMenus.reduce(
    (current, candidate) => Math.max(current, menuMatchScore(pathname, candidate)),
    0,
  );
  return score === best;
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
        open ? "rotate-180" : ""
      }`}
      fill="none"
    >
      <path
        d="M2.5 4.5 6 8l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MegaMenuLink({
  item,
  onNavigate,
}: {
  item: MegaMenuItem;
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  return (
    <NavAnchor
      href={item.href}
      onClick={onNavigate}
      className="group flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold">
        <Icon className="h-4 w-4" aria-hidden strokeWidth={1.75} />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-medium leading-snug text-white">
          {item.label}
        </span>
        <span className="mt-1 block text-xs leading-snug text-white/70">
          {item.description}
        </span>
      </span>
    </NavAnchor>
  );
}

function MegaMenuPanel({
  menu,
  onNavigate,
}: {
  menu: MegaMenu;
  onNavigate: () => void;
}) {
  const columns = menu.groups.length > 1 ? "xl:grid-cols-2" : "grid-cols-1";

  return (
    <div className="rounded-[1.35rem] border border-white/10 bg-navy p-3 shadow-[0_18px_50px_rgba(2,24,72,0.28)] xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none">
      <div
        className={`grid gap-4 ${
          menu.groups.length > 1
            ? "xl:grid-cols-2"
            : menu.promo
              ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
              : columns
        }`}
      >
        {menu.groups.map((group, index) => (
          <div key={group.label ?? menu.id} className="min-w-0">
            {group.label ? (
              <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                {group.label}
              </p>
            ) : null}
            <div
              className={
                menu.groups.length === 1
                  ? "grid gap-1 sm:grid-cols-2 xl:grid-cols-3"
                  : "flex flex-col"
              }
            >
              {group.items.map((item) => (
                <MegaMenuLink
                  key={item.id}
                  item={item}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
            {menu.promo && index === menu.groups.length - 1 ? (
              <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-base font-medium text-white">{menu.promo.title}</p>
                <p className="mt-1 text-xs leading-snug text-white/70">
                  {menu.promo.body}
                </p>
                <NavAnchor
                  href={menu.promo.ctaHref}
                  onClick={onNavigate}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {menu.promo.ctaLabel}
                  <span aria-hidden>→</span>
                </NavAnchor>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {menu.footer ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-3 py-3">
          <p className="text-base text-white">{menu.footer.text}</p>
          <NavAnchor
            href={menu.footer.ctaHref}
            onClick={onNavigate}
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {menu.footer.ctaLabel}
            <span aria-hidden>→</span>
          </NavAnchor>
        </div>
      ) : null}
    </div>
  );
}

function HeaderCta({
  label,
  href,
  onNavigate,
}: {
  label: string;
  href: string;
  onNavigate?: () => void;
}) {
  const className =
    "type-button group inline-flex items-center gap-2.5 rounded-full bg-gold py-2 pl-5 pr-2 text-navy-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
  const arrow = (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white transition group-hover:translate-x-0.5 motion-reduce:transition-none">
      <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );

  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        {label}
        {arrow}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onNavigate} className={className}>
      {label}
      {arrow}
    </Link>
  );
}

export function SiteHeader({ variant = "standalone" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openState, setOpenState] = useState<{
    id: string;
    path: string;
  } | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelId = useId();
  const isStandalone = variant === "standalone";
  const overlaysHero = isNavyHeroPage(pathname);
  const isIndividuals =
    pathname === "/for-individuals" ||
    pathname.startsWith("/for-individuals/");
  const isOrganizations =
    pathname === "/for-organizations" ||
    pathname.startsWith("/for-organizations/");
  const ctaLabel = isIndividuals
    ? "Find a Provider"
    : isOrganizations
      ? "Refer a patient"
      : "Download Our Apps";
  const ctaHref = isIndividuals
    ? siteConfig.findProviderUrl
    : isOrganizations
      ? siteConfig.referAPatientUrl
      : "/download";
  const openMenuId = openState?.path === pathname ? openState.id : null;

  function closeMenus() {
    setOpenState(null);
  }

  function openMenuById(id: string) {
    setOpenState({ id, path: pathname });
  }

  function focusFirstPanelLink() {
    const firstLink = panelRef.current?.querySelector<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    firstLink?.focus();
  }

  useEffect(() => {
    if (!isStandalone) return;
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isStandalone]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenState(null);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (openMenuId) {
        const trigger = triggerRefs.current[openMenuId];
        setOpenState(null);
        trigger?.focus();
      }
      setMobileOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenuId]);

  useEffect(() => {
    if (!openMenuId) return;
    focusFirstPanelLink();
  }, [openMenuId]);

  const menuOpen = Boolean(openMenuId);
  const shellClass = isStandalone
    ? overlaysHero
      ? `sticky top-0 z-50 w-full transition-[background-color,backdrop-filter] ${
          scrolled || menuOpen
            ? "bg-navy/95 backdrop-blur-md"
            : "bg-transparent"
        }`
      : `sticky top-0 z-50 w-full bg-navy-atmosphere transition-[background-color,box-shadow,backdrop-filter] ${
          scrolled || menuOpen
            ? "bg-navy/95 backdrop-blur-md shadow-[0_8px_30px_rgba(2,24,72,0.25)]"
            : ""
        }`
    : "relative z-30";

  const innerClass = isStandalone
    ? "site-container flex items-center justify-between gap-4 px-3 pb-4 pt-7 md:px-4 md:pt-8"
    : "site-container flex items-center justify-between gap-4 px-3 py-5 md:px-4 md:py-6";

  return (
    <>
      <header ref={headerRef} className={shellClass}>
      <div className={innerClass}>
        <Link
          href="/"
          className="relative z-50 flex shrink-0 items-center transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          onClick={() => {
            setMobileOpen(false);
            closeMenus();
          }}
        >
          <LoveJoyLogo className="h-10 w-auto md:h-11" />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 xl:flex"
        >
          {megaMenus.map((menu) => {
            const open = openMenuId === menu.id;
            const active = open || menuIsActive(pathname, menu);
            return (
              <div key={menu.id} className="relative">
                <button
                  ref={(node) => {
                    triggerRefs.current[menu.id] = node;
                  }}
                  type="button"
                  aria-expanded={open}
                  aria-controls={open ? `${panelId}-${menu.id}` : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-md text-base font-semibold leading-none tracking-[0.01em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    active ? "text-gold" : "text-white hover:text-white"
                  }`}
                  onClick={() => {
                    if (openMenuId === menu.id) {
                      closeMenus();
                      return;
                    }
                    openMenuById(menu.id);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown") return;
                    event.preventDefault();
                    openMenuById(menu.id);
                  }}
                >
                  {menu.label}
                  <ChevronIcon open={open} />
                </button>
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <HeaderCta label={ctaLabel} href={ctaHref} />
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:hidden"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-current transition motion-reduce:transition-none ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition motion-reduce:transition-none ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition motion-reduce:transition-none ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {openMenuId ? (
        <div
          ref={panelRef}
          id={`${panelId}-${openMenuId}`}
          className="absolute inset-x-0 top-full hidden border-t border-white/10 bg-navy shadow-[0_18px_40px_rgba(2,24,72,0.35)] xl:block"
        >
          <div className="site-container min-h-[32rem] px-3 py-5 md:px-4">
            <MegaMenuPanel
              menu={megaMenus.find((menu) => menu.id === openMenuId)!}
              onNavigate={closeMenus}
            />
          </div>
        </div>
      ) : null}
    </header>

      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-navy/95 px-4 pb-10 pt-28 backdrop-blur-md transition xl:hidden motion-reduce:transition-none ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex max-w-lg flex-col gap-1">
          {megaMenus.map((menu) => {
            const expanded = expandedMobileId === menu.id;
            const sectionId = `${panelId}-${menu.id}`;
            return (
              <div key={menu.id} className="border-b border-white/10 py-1">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={sectionId}
                  className="flex min-h-12 w-full items-center justify-between rounded-2xl px-3 py-3 text-left text-2xl font-display text-white transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  onClick={() =>
                    setExpandedMobileId((current) =>
                      current === menu.id ? null : menu.id,
                    )
                  }
                >
                  {menu.label}
                  <ChevronIcon open={expanded} />
                </button>
                {expanded ? (
                  <div id={sectionId} className="pb-3">
                    <MegaMenuPanel
                      menu={menu}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </div>
                ) : null}
              </div>
            );
          })}
          <div className="mt-4 px-1">
            <HeaderCta
              label={ctaLabel}
              href={ctaHref}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </nav>
      </div>
    </>
  );
}
