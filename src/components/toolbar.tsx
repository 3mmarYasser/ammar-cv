"use client"

import { useState } from "react"
import { Download, Printer } from "lucide-react"
import { generatePDF } from "@/utils/pdf-generator"

/**
 * Floating, no-print controls:
 *  - Download CV → generates a clean PDF directly with jsPDF (selectable text,
 *    clickable links).
 *  - Print → opens the browser print dialog, which uses the @media print
 *    stylesheet (also good for "Save as PDF").
 */
export function Toolbar() {
    const [isGenerating, setIsGenerating] = useState(false)

    const handleDownload = async () => {
        setIsGenerating(true)
        try {
            await generatePDF()
        } catch (error) {
            console.error("PDF generation failed:", error)
            alert("There was an error generating the PDF. Please try again.")
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <div className="no-print fixed top-4 end-4 z-50 flex items-center gap-2">
            <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-body shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
                <Printer className="h-4 w-4" aria-hidden />
                Print
            </button>
            <button
                type="button"
                onClick={handleDownload}
                disabled={isGenerating}
                className="flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-70"
            >
                {isGenerating ? (
                    <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Generating…
                    </>
                ) : (
                    <>
                        <Download className="h-4 w-4" aria-hidden />
                        Download CV
                    </>
                )}
            </button>
        </div>
    )
}
