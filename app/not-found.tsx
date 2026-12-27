import { buttonClass } from "@/components/Button";
import Link from "next/link";
import { Fraunces, Geist } from "next/font/google";

// Root 404 renders outside app/[locale]/layout.tsx, so it provides its own <html> and <body>.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export default function NotFound() {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} h-full`}>
      <body className="min-h-full bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        <main className="flex min-h-screen items-center justify-center px-4">
          <div className="tile flex w-full max-w-xl flex-col items-center gap-4 p-8 text-center lg:p-12">
            <p className="font-display text-6xl text-[var(--accent)]">404</p>
            <h1 className="font-display text-3xl font-medium tracking-tight">Page not found</h1>
            <p className="text-[var(--text-secondary)]">
              The page you are trying to access does not exist or was moved.
            </p>
            <Link href="/" className={buttonClass("primary", "md", "mt-4")}>
              Go to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
