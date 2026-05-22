import { cvData } from "@/utils/cv-data"

export function LanguageSection() {
    return (
        <div className="grid gap-5 sm:grid-cols-3">
            {cvData.languages.map((language) => (
                <div key={language.name}>
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-ink">{language.name}</span>
                        <span className="text-sm text-muted">{language.level}</span>
                    </div>
                    <div className="mt-2 flex gap-1" aria-hidden>
                        {[...Array(5)].map((_, i) => (
                            <span
                                key={i}
                                className={`h-1.5 flex-1 rounded-full ${
                                    i < language.proficiency ? "bg-accent" : "bg-line"
                                }`}
                            />
                        ))}
                    </div>
                    <p className="mt-1.5 text-xs text-faint">{language.display}</p>
                </div>
            ))}
        </div>
    )
}
