import type React from "react"

interface SectionProps {
    id: string
    title: string
    children: React.ReactNode
}

/** A resume section: an uppercase accent label with a hairline rule, then content. */
export function Section({ id, title, children }: SectionProps) {
    return (
        <section aria-labelledby={id} className="mt-9 first:mt-0">
            <h2
                id={id}
                className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent"
            >
                <span>{title}</span>
                <span aria-hidden className="h-px flex-1 bg-line" />
            </h2>
            <div className="mt-4">{children}</div>
        </section>
    )
}
