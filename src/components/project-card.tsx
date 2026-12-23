import Image from "next/image";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, href, image } = project;

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#a3c269]/[0.065] p-5 transition-colors focus-within:border-green-light">
      {/* Reserve room for a screenshot even when no image is set. */}
      <div className="relative -mx-5 -mt-5 mb-5 h-28 md:h-32 2xl:h-40 overflow-hidden">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      <h2 className="font-helvetica text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold leading-tight text-white">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start justify-between gap-2 after:absolute after:inset-0 after:rounded-lg after:transition-colors hover:after:bg-white/[0.035] focus-visible:outline-green-light"
          >
            {title}
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6 shrink-0 text-green-light motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5">
              <path d="M4 20 20 4M5 4h15v15" />
            </svg>
          </a>
        ) : title}
      </h2>
      <p className="mb-6 mt-2 font-sans_serif text-sm leading-relaxed text-content">
        {description}
      </p>
      <ul className="mt-auto flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
        {tags.map((tag) => (
          <li key={tag} className="rounded-sm bg-[#a3c269]/10 px-2 py-1 text-xs text-[#cfdfa9]">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}
