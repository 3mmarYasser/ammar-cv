import { cvData } from "@/utils/cv-data"

const TIERS: { label: string; key: keyof typeof cvData.skills; emphasis: boolean }[] = [
    { label: "Core", key: "core", emphasis: true },
    { label: "Strong", key: "strong", emphasis: false },
    { label: "Familiar", key: "familiar", emphasis: false },
]

/** Three-tier skill list rendered as grouped chips. */
export function SkillTiers() {
    return (
        <dl className="space-y-3">
            {TIERS.map(({ label, key, emphasis }) => (
                <div key={key} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                    <dt className="w-20 shrink-0 pt-1 text-xs font-semibold uppercase tracking-wide text-muted">
                        {label}
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                        {cvData.skills[key].map((skill) => (
                            <span
                                key={skill}
                                className={
                                    emphasis
                                        ? "rounded-md border border-accent-soft bg-accent-soft px-2.5 py-1 text-sm font-medium text-accent-strong"
                                        : "rounded-md border border-line bg-white px-2.5 py-1 text-sm text-body"
                                }
                            >
                                {skill}
                            </span>
                        ))}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
