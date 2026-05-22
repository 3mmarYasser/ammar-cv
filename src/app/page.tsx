import { Mail, Phone, MapPin, Github, Linkedin, Globe } from "lucide-react"
import { Toolbar } from "@/components/toolbar"
import { Section } from "@/components/section"
import { SkillTiers } from "@/components/skill-tiers"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { LanguageSection } from "@/components/language-section"
import { cvData } from "@/utils/cv-data"

const { personal, summary, focus, education } = cvData

export default function Resume() {
    return (
        <main className="min-h-screen px-4 py-8 sm:py-10">
            <Toolbar />

            <article className="resume-sheet mx-auto max-w-3xl rounded-xl border border-line bg-paper p-7 shadow-sm sm:p-10">
                {/* Header */}
                <header className="avoid-break border-b border-line pb-6">
                    <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                        {personal.firstName} {personal.lastName}
                    </h1>
                    <p className="mt-1 text-lg font-medium text-accent">{personal.title}</p>

                    <ul className="mt-3 flex flex-wrap gap-2">
                        {focus.map((item) => (
                            <li
                                key={item}
                                className="rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent-strong"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                        <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                            <Mail className="h-4 w-4" aria-hidden />
                            {personal.email}
                        </a>
                        <a href={`tel:${personal.phone}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                            <Phone className="h-4 w-4" aria-hidden />
                            {personal.phone}
                        </a>
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" aria-hidden />
                            {personal.location}
                        </span>
                        <a
                            href={`https://${personal.github}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent"
                        >
                            <Github className="h-4 w-4" aria-hidden />
                            {personal.github}
                        </a>
                        <a
                            href={`https://${personal.linkedin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent"
                        >
                            <Linkedin className="h-4 w-4" aria-hidden />
                            {personal.linkedin}
                        </a>
                        <a
                            href={`https://${personal.portfolio}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-accent"
                        >
                            <Globe className="h-4 w-4" aria-hidden />
                            {personal.portfolio}
                        </a>
                    </div>
                </header>

                <Section id="summary" title="Summary">
                    <p className="text-[15px] leading-relaxed text-body">{summary}</p>
                </Section>

                <Section id="skills" title="Skills">
                    <SkillTiers />
                </Section>

                <Section id="experience" title="Experience">
                    <Experience />
                </Section>

                <Section id="projects" title="Selected Projects">
                    <Projects />
                </Section>

                <Section id="education" title="Education">
                    <h3 className="text-base font-semibold text-ink">{education.institution}</h3>
                    <p className="text-sm text-body">{education.degree}</p>
                </Section>

                <Section id="languages" title="Languages">
                    <LanguageSection />
                </Section>
            </article>
        </main>
    )
}
