import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leandro David Bechara | Portfolio",
  description:
    "Information Systems Engineer · Data Engineering, Data Analytics & Full Stack Development. Projects, skills and contact.",
};

// <html> and <body> live in app/[locale]/layout.tsx (lang follows the route locale, pages stay static)
// and in app/not-found.tsx for the root 404.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
