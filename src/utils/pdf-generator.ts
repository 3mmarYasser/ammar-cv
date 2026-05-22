import { jsPDF } from "jspdf"
import { cvData } from "@/utils/cv-data"

// Palette mirrors the on-screen design (teal accent + slate scale).
type RGB = [number, number, number]
const ACCENT: RGB = [15, 118, 110]
const INK: RGB = [15, 23, 42]
const BODY: RGB = [51, 65, 85]
const MUTED: RGB = [100, 116, 139]
const LINE: RGB = [203, 213, 225]

const isLink = (url: string) => /^https?:\/\//i.test(url)
const stripHtml = (s: string) => s.replace(/<[^>]+>/g, "")

/**
 * Generates a clean, recruiter-ready PDF with jsPDF.
 * Text is real (selectable / ATS-parseable) and links are clickable but kept
 * visually quiet so the document stays clean.
 *
 * Note: jsPDF's built-in fonts don't include Arabic glyphs, so Arabic project
 * names are intentionally omitted here (the web page renders them).
 */
export async function generatePDF() {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true })

    const M = 16 // page margin
    const PW = 210 // A4 width (mm)
    const PH = 297 // A4 height (mm)
    const CW = PW - M * 2 // content width
    const BOTTOM = PH - 14
    let y = M

    const { personal, summary, focus, skills, workHistory, projects, education, languages } = cvData

    const setColor = (c: RGB) => doc.setTextColor(c[0], c[1], c[2])

    // Add a new page if `need` mm won't fit.
    const ensure = (need: number) => {
        if (y + need > BOTTOM) {
            doc.addPage()
            y = M
        }
    }

    const sectionHeader = (title: string) => {
        ensure(12)
        doc.setFont("helvetica", "bold")
        doc.setFontSize(9)
        setColor(ACCENT)
        doc.text(title.toUpperCase(), M, y)
        y += 1.8
        doc.setDrawColor(LINE[0], LINE[1], LINE[2])
        doc.setLineWidth(0.2)
        doc.line(M, y, M + CW, y)
        y += 4.8
    }

    // ---- Header -------------------------------------------------------------
    doc.setFont("helvetica", "bold")
    doc.setFontSize(22)
    setColor(INK)
    doc.text(`${personal.firstName} ${personal.lastName}`, M, y)
    y += 7.5

    doc.setFont("helvetica", "normal")
    doc.setFontSize(12)
    setColor(ACCENT)
    doc.text(personal.title, M, y)
    y += 5.5

    doc.setFontSize(8.5)
    setColor(MUTED)
    doc.text(focus.join("   •   "), M, y)
    y += 5

    // Contact rows — links are present but rendered in body color (not bright),
    // so they read as plain text yet remain clickable.
    const inlineRow = (items: { text: string; url?: string }[]) => {
        let x = M
        doc.setFontSize(8.5)
        items.forEach((it, i) => {
            setColor(BODY)
            if (it.url) doc.textWithLink(it.text, x, y, { url: it.url })
            else doc.text(it.text, x, y)
            x += doc.getTextWidth(it.text)
            if (i < items.length - 1) {
                setColor(LINE)
                doc.text("   |   ", x, y)
                x += doc.getTextWidth("   |   ")
            }
        })
        y += 4.5
    }

    inlineRow([
        { text: personal.email, url: `mailto:${personal.email}` },
        { text: personal.phone, url: `tel:${personal.phone}` },
        { text: personal.location },
    ])
    inlineRow([
        { text: personal.github, url: `https://${personal.github}` },
        { text: personal.linkedin, url: `https://${personal.linkedin}` },
        { text: personal.portfolio, url: `https://${personal.portfolio}` },
    ])
    y += 4

    // ---- Summary ------------------------------------------------------------
    sectionHeader("Summary")
    doc.setFont("helvetica", "normal")
    doc.setFontSize(9)
    setColor(BODY)
    {
        const lines = doc.splitTextToSize(summary, CW)
        ensure(lines.length * 4)
        doc.text(lines, M, y)
        y += lines.length * 4 + 4
    }

    // ---- Skills -------------------------------------------------------------
    sectionHeader("Skills")
    {
        const tiers: [string, string[]][] = [
            ["Core", skills.core],
            ["Strong", skills.strong],
            ["Familiar", skills.familiar],
        ]
        const labelW = 22
        tiers.forEach(([label, arr]) => {
            doc.setFontSize(8.5)
            const lines = doc.splitTextToSize(arr.join("   •   "), CW - labelW)
            ensure(lines.length * 4 + 1)
            doc.setFont("helvetica", "bold")
            setColor(MUTED)
            doc.text(label.toUpperCase(), M, y)
            doc.setFont("helvetica", "normal")
            setColor(BODY)
            doc.text(lines, M + labelW, y)
            y += Math.max(lines.length * 4, 4) + 1.6
        })
        y += 2.5
    }

    // ---- Experience ---------------------------------------------------------
    sectionHeader("Experience")
    workHistory.forEach((job) => {
        ensure(16)
        doc.setFont("helvetica", "bold")
        doc.setFontSize(10)
        setColor(INK)
        doc.text(`${job.title} · ${job.company}`, M, y)
        doc.setFont("helvetica", "normal")
        doc.setFontSize(8.5)
        setColor(MUTED)
        doc.text(job.period, M + CW - doc.getTextWidth(job.period), y)
        y += 4

        doc.setFontSize(8)
        setColor(MUTED)
        doc.text(job.engagement ? `${job.location} · ${job.engagement}` : job.location, M, y)
        y += 3.8

        doc.setFontSize(8.5)
        job.responsibilities.forEach((resp) => {
            const lines = doc.splitTextToSize(stripHtml(resp), CW - 4)
            ensure(lines.length * 3.7 + 1)
            setColor(ACCENT)
            doc.text("•", M, y)
            setColor(BODY)
            doc.text(lines, M + 4, y)
            y += lines.length * 3.7 + 1.3
        })
        y += 3.5
    })

    // ---- Selected Projects --------------------------------------------------
    sectionHeader("Selected Projects")
    projects.forEach((p) => {
        ensure(13)
        const hasLive = isLink(p.liveUrl)
        doc.setFont("helvetica", "bold")
        doc.setFontSize(9.5)
        if (hasLive) {
            // Name doubles as the (quiet) live link.
            setColor(ACCENT)
            doc.textWithLink(p.name, M, y, { url: p.liveUrl })
        } else {
            setColor(INK)
            doc.text(p.name, M, y)
        }
        if (p.role) {
            const nameW = doc.getTextWidth(p.name)
            doc.setFont("helvetica", "normal")
            doc.setFontSize(7.5)
            setColor(MUTED)
            doc.text(`(${p.role})`, M + nameW + 4, y)
        }
        y += 4

        doc.setFont("helvetica", "normal")
        doc.setFontSize(8.5)
        setColor(BODY)
        {
            const lines = doc.splitTextToSize(p.description, CW)
            ensure(lines.length * 3.6 + 1)
            doc.text(lines, M, y)
            y += lines.length * 3.6
        }
        if (p.techStack.length > 0) {
            doc.setFontSize(8)
            setColor(MUTED)
            const lines = doc.splitTextToSize(p.techStack.join("  ·  "), CW)
            doc.text(lines, M, y + 0.5)
            y += lines.length * 3.4 + 0.5
        }
        y += 3
    })

    // ---- Education ----------------------------------------------------------
    sectionHeader("Education")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9.5)
    setColor(INK)
    doc.text(education.institution, M, y)
    y += 4
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8.5)
    setColor(BODY)
    doc.text(education.degree, M, y)
    y += 7

    // ---- Languages ----------------------------------------------------------
    sectionHeader("Languages")
    doc.setFontSize(9)
    languages.forEach((lang) => {
        ensure(5)
        doc.setFont("helvetica", "bold")
        setColor(INK)
        doc.text(lang.name, M, y)
        doc.setFont("helvetica", "normal")
        setColor(MUTED)
        doc.text(`${lang.level} — ${lang.display}`, M + 28, y)
        y += 5
    })

    doc.save(`${personal.firstName}_${personal.lastName}_CV.pdf`)
}
