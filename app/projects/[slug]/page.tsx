import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WavyUnderline } from "@/components/ui/wavy-underline";
import { getProject, projectSlug } from "@/lib/projects";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return site.work.projects.map((project) => ({
    slug: projectSlug(project.href),
  }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = site.work.projects.find((item) => projectSlug(item.href) === slug);
  return {
    title: project?.name ?? "Project",
  };
}

function VisitArrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden>
      <path
        d="M12.75 4V10.5C12.75 10.6989 12.671 10.8897 12.5303 11.0303C12.3896 11.171 12.1989 11.25 12 11.25C11.8011 11.25 11.6103 11.171 11.4696 11.0303C11.329 10.8897 11.25 10.6989 11.25 10.5V5.8125L4.5306 12.5306C4.3897 12.6715 4.19861 12.7507 3.99935 12.7507C3.80009 12.7507 3.60899 12.6715 3.4681 12.5306C3.3272 12.3897 3.24805 12.1986 3.24805 11.9994C3.24805 11.8001 3.3272 11.609 3.4681 11.4681L10.1875 4.75H5.49997C5.30106 4.75 5.11029 4.67098 4.96964 4.53033C4.82899 4.38968 4.74997 4.19891 4.74997 4C4.74997 3.80109 4.82899 3.61032 4.96964 3.46967C5.11029 3.32902 5.30106 3.25 5.49997 3.25H12C12.1989 3.25 12.3896 3.32902 12.5303 3.46967C12.671 3.61032 12.75 3.80109 12.75 4Z"
        fill="currentColor"
      />
    </svg>
  );
}

const labelClass =
  "text-[1.125rem] leading-[1.35] font-medium tracking-[-0.0625rem] capitalize min-[480px]:text-[1.25rem] min-[768px]:text-[1.375rem] min-[992px]:text-[1.5rem]";

async function ProjectContent({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = site.work.projects.find((item) => projectSlug(item.href) === slug);
  const details = getProject(slug);
  if (!project || !details) notFound();

  const nextProjects = site.work.projects
    .filter((item) => projectSlug(item.href) !== slug)
    .slice(0, 4);

  const gallery = Array.from({ length: details.galleryCount }, (_, index) => ({
    src: `/images/projects/${slug}/gallery-${index + 1}.avif`,
    alt: `${project.name} gallery image ${index + 1}`,
  }));

  return (
    <main>
      <section className="px-4 py-10 min-[480px]:py-12 min-[768px]:py-16 min-[992px]:px-8 min-[992px]:py-20">
        <div className="text-center">
          <h1 className="font-serif text-[4rem] leading-none font-normal tracking-[-0.15625rem] min-[480px]:text-[5rem] min-[768px]:text-[6.5rem] min-[768px]:tracking-[-0.1875rem] min-[992px]:text-[8rem] min-[992px]:tracking-[-0.25rem]">
            {project.name}
          </h1>
          <p className={`mt-[0.875rem] min-[480px]:mt-[0.9rem] min-[768px]:mt-[0.95rem] min-[992px]:mt-4 ${labelClass}`}>
            {project.industry}
          </p>
        </div>

        <div className="relative mt-7 aspect-[2/3] w-full overflow-hidden min-[480px]:aspect-[2/1] min-[768px]:mt-9 min-[992px]:mt-10">
          <Image
            src={`/images/projects/${slug}/hero.avif`}
            alt={project.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-10 flex flex-col gap-16 min-[480px]:mt-12 min-[480px]:gap-20 min-[768px]:mt-16 min-[768px]:grid min-[768px]:grid-cols-2 min-[768px]:gap-[0.95rem] min-[992px]:mt-20 min-[992px]:gap-4">
          <div className="order-2 flex flex-col gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:order-1 min-[768px]:gap-[0.95rem] min-[992px]:gap-4">
            <p className={labelClass}>Services</p>
            <p className="text-[0.875rem] leading-normal tracking-[-0.03125rem] min-[480px]:text-[1.125rem]">
              {details.services}
            </p>
          </div>

          <div className="order-1 flex flex-col items-start gap-[0.875rem] min-[480px]:gap-[0.9rem] min-[768px]:order-2 min-[768px]:gap-[0.95rem] min-[992px]:gap-4">
            <p className={labelClass}>Overview</p>
            <p className="text-[1.125rem] leading-normal tracking-[-0.03125rem] min-[768px]:text-[1.25rem]">
              {details.overview}
            </p>
            <div className="h-[1.125rem] min-[768px]:h-5" />
            <a
              href={details.website}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 text-[1rem] leading-none tracking-[-0.015625rem] capitalize min-[480px]:text-[1.5rem] min-[768px]:text-[1.75rem] min-[992px]:text-[1.125rem]"
            >
              View Website
              <VisitArrow />
              <WavyUnderline wide />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-[0.875rem] min-[480px]:mt-12 min-[480px]:gap-[0.9rem] min-[768px]:mt-[4.5rem] min-[768px]:grid-cols-2 min-[768px]:gap-[0.95rem] min-[992px]:mt-20 min-[992px]:gap-4">
          {gallery.map((image) => (
            <div key={image.src} className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 py-10 min-[480px]:py-12 min-[768px]:py-16 min-[992px]:px-8 min-[992px]:py-20">
        <h2 className="text-center font-serif text-[4.5rem] leading-none font-normal tracking-[-0.15625rem] min-[480px]:text-[6.5rem] min-[768px]:text-[8rem] min-[768px]:tracking-[-0.1875rem] min-[992px]:text-[10rem] min-[992px]:tracking-[-0.25rem]">
          ( Next Projects )
        </h2>
        <div className="h-8 min-[480px]:h-9 min-[768px]:h-11 min-[992px]:h-12" />
        <div className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-4">
          {nextProjects.map((item) => {
            const itemSlug = projectSlug(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col gap-2 text-inherit no-underline min-[768px]:gap-7 min-[992px]:gap-8"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={`/images/projects/${itemSlug}/hero.avif`}
                    alt={item.name}
                    fill
                    sizes="(max-width: 767px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <p className={labelClass}>{item.name}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<main className="min-h-[60vh]" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
