"use client";

import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/lib/i18n/navigation";
import type { AppLocale } from "@/lib/i18n/routing";
import { buttonClass } from "./Button";
import { LanguageToggle } from "./LanguageToggle";

type HeaderProps = {
  showSectionLinks?: boolean;
};

export function Header({ showSectionLinks = true }: HeaderProps) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // On the home page, section links are in-page anchors.
  const isHomePage = pathname === "/" || pathname === "/es";
  const useAnchors = showSectionLinks && isHomePage;

  const links = [
    { href: useAnchors ? "#experience" : "/#experience", label: t("experience") },
    { href: useAnchors ? "#skills" : "/#skills", label: t("skills") },
    { href: useAnchors ? "#projects" : "/projects", label: t("projects") },
    { href: useAnchors ? "#contact" : "/#contact", label: t("contact") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg-primary)]/72 backdrop-blur-xl">
      <div className="container-width flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          locale={locale}
          className="rounded-lg font-display text-xl font-medium tracking-tight transition-colors hover:text-[var(--accent)] active:text-[var(--accent-pressed)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          Leandro Bechara
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              locale={locale}
              className={buttonClass("ghost", "sm")}
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-2">
            <LanguageToggle />
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? t("close_menu") : t("open_menu")}
          aria-expanded={open}
          className={buttonClass("secondary", "icon", "md:hidden")}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg-secondary)] md:hidden">
          <div className="container-width flex flex-col gap-2 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                locale={locale}
                onClick={() => setOpen(false)}
                className={buttonClass("ghost", "md", "justify-start")}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <LanguageToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
