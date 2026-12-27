import { ProjectCard } from "@/components/ProjectCard";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import { SectionHeading } from "@/components/SectionHeading";
import { getProjects } from "@/lib/projects";
import type { AppLocale } from "@/lib/i18n/routing";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

type ProjectsPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

// Repeating bento rhythm on the 12-column grid: 7 + 5, then 5 + 7.
const spanPattern = [
  "md:col-span-6 lg:col-span-7",
  "md:col-span-6 lg:col-span-5",
  "md:col-span-6 lg:col-span-5",
  "md:col-span-6 lg:col-span-7",
];

export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const isSpanish = locale === "es";

  return {
    title: isSpanish ? "Proyectos | Leandro David Bechara" : "Projects | Leandro David Bechara",
    description: isSpanish
      ? "Listado de proyectos de Leandro David Bechara en datos, backend, mobile, web y videojuegos."
      : "Project list by Leandro David Bechara across data, backend, mobile, web and game development.",
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  const t = await getTranslations("projects");
  const projects = getProjects();

  return (
    <section className="section-spacing pb-24 lg:pb-32">
      <div className="container-width">
        <ScrollAnimation>
          <SectionHeading as="h1" title={t("title")} subtitle={t("subtitle")} />
        </ScrollAnimation>
        <div className="bento">
          {projects.map((project, index) => (
            <ScrollAnimation
              key={project.slug}
              delay={(index % 3) * 0.08}
              className={cn("col-span-12", spanPattern[index % spanPattern.length])}
            >
              <ProjectCard
                project={project}
                locale={locale}
                viewLabel={t("view_project")}
                size={index === 0 ? "feature" : "default"}
              />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
