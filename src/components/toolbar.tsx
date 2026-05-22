"use client"

import { useState } from "react"
import { Download, Languages } from "lucide-react"

/**
 * Floating, no-print controls:
 *  - Download CV → triggers the browser print dialog (clean, ATS-parseable PDF
 *    via the @media print stylesheet; "Save as PDF" keeps links clickable).
 *  - Direction toggle → flips the page between LTR and RTL to demonstrate the
 *    RTL-native layout. Content stays English; only the layout direction changes.
 */
export function Toolbar() {
    const [dir, setDir] = useState<"ltr" | "rtl">("ltr")

    const toggleDir = () => {
        const next = dir === "ltr" ? "rtl" : "ltr"
        document.documentElement.setAttribute("dir", next)
        setDir(next)
    }

    return (
        <div className="no-print fixed top-4 end-4 z-50 flex items-center gap-2">
            <button
                type="button"
                onClick={toggleDir}
                aria-pressed={dir === "rtl"}
                title="Toggle layout direction (LTR / RTL)"
                className="flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-body shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
                <Languages className="h-4 w-4" aria-hidden />
                {dir === "ltr" ? "RTL" : "LTR"}
            </button>
            <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-accent-strong"
            >
                <Download className="h-4 w-4" aria-hidden />
                Download CV
            </button>
        </div>
    )
}
