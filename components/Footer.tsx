import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { buttonClass } from "./Button";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="container-width flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-[var(--text-secondary)]">{t("copyright", { year })}</p>
          <p className="text-xs text-[var(--text-muted)]">{t("made_with")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a href="mailto:leodbechara@gmail.com" className={buttonClass("ghost", "sm")}>
            <Mail className="size-4" aria-hidden /> Email
          </a>
          <a
            href="https://github.com/LeandroDBechara"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("ghost", "sm")}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/leandrodavidbechara"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("ghost", "sm")}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
