import { ExternalLink, Github } from "lucide-react"
import { cvData, type Project } from "@/utils/cv-data"

/** A link slot only renders when it holds a real URL — placeholders/empties are hidden. */
const isLink = (url: string) => /^https?:\/\//i.test(url)

function ProjectCard({ project }: { project: Project }) {
    const hasLive = isLink(project.liveUrl)
    const hasRepo = isLink(project.repoUrl)

    return (
        <article className="avoid-break flex flex-col rounded-lg border border-line bg-white p-4">
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-ink">
                    {project.name}
                    {project.nameArabic && (
                        <span dir="rtl" lang="ar" className="ms-2 font-normal text-muted">
                            {project.nameArabic}
                        </span>
                    )}
                </h3>
                {project.role && (
                    <span className="shrink-0 rounded-full bg-accent-tint px-2 py-0.5 text-xs font-medium text-accent-strong">
                        {project.role}
                    </span>
                )}
            </div>

            <p className="mt-1.5 grow text-sm leading-relaxed text-body">{project.description}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
                {project.techStack.length > 0 ? (
                    project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded border border-line bg-canvas px-2 py-0.5 text-xs text-muted"
                        >
                            {tech}
                        </span>
                    ))
                ) : (
                    <span className="text-xs italic text-faint">[confirm stack]</span>
                )}
            </div>

            {(hasLive || hasRepo) && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                    {hasLive && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
                        >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                            Live
                            <span className="sr-only"> demo of {project.name}</span>
                        </a>
                    )}
                    {hasRepo && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm font-medium text-body transition-colors hover:border-accent hover:text-accent"
                        >
                            <Github className="h-3.5 w-3.5" aria-hidden />
                            Code
                            <span className="sr-only"> repository for {project.name}</span>
                        </a>
                    )}
                </div>
            )}
        </article>
    )
}

export function Projects() {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {cvData.projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
            ))}
        </div>
    )
}
