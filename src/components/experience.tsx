import { cvData } from "@/utils/cv-data"

/** Work history. Bullets carry a bold lead phrase via inline <strong>; content is
 *  authored in cv-data.ts (no user input), so dangerouslySetInnerHTML is safe here. */
export function Experience() {
    return (
        <div className="space-y-7">
            {cvData.workHistory.map((job) => (
                <article key={`${job.company}-${job.period}`} className="avoid-break">
                    <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                        <h3 className="text-base font-semibold text-ink">
                            {job.title}
                            <span className="font-normal text-muted"> · {job.company}</span>
                        </h3>
                        <p className="shrink-0 text-sm text-muted">{job.period}</p>
                    </div>
                    <p className="text-xs text-faint">
                        {job.location}
                        {job.engagement ? ` · ${job.engagement}` : ""}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                        {job.responsibilities.map((resp, i) => (
                            <li
                                key={i}
                                className="relative ps-4 text-sm leading-relaxed text-body marker:text-accent
                                           before:absolute before:start-0 before:top-[0.6em] before:h-1 before:w-1
                                           before:rounded-full before:bg-accent"
                                dangerouslySetInnerHTML={{ __html: resp }}
                            />
                        ))}
                    </ul>
                </article>
            ))}
        </div>
    )
}
