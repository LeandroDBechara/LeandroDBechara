import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocalePreferenceSync } from "@/components/LocalePreferenceSync";
import { PageTransition } from "@/components/PageTransition";
import { routing } from "@/lib/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Fraunces, Geist } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

// Two typefaces only: Fraunces for display headings, Geist for body and UI.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${fraunces.variable} ${geist.variable} h-full`}>
      <body className="min-h-full bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <NextIntlClientProvider>
          <LocalePreferenceSync />
          <Header />
          <PageTransition>
            <main className="min-h-screen pt-16">{children}</main>
          </PageTransition>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
