// Single source of truth for the resume.
// Honest-content rules applied: no fabricated metrics, no overlapping "Principal"
// titles, tiered skills. Anything only Ammar can confirm is marked with a
// `[PLACEHOLDER: ...]`, `[METRIC: ...]`, `[LINK ...]` token or a `// REVIEW:` note.
// These render verbatim on the page on purpose, so they are impossible to miss.

export interface Project {
    name: string
    /** Arabic display name, rendered RTL when present. */
    nameArabic?: string
    description: string
    techStack: string[]
    /** Use a real https URL to show a "Live" button; "" or a "[LINK ...]" placeholder hides it. */
    liveUrl: string
    repoUrl: string
    /** Honest framing when Ammar was a contributor rather than sole owner. */
    role?: string
}

export const cvData = {
    personal: {
        firstName: "AMMAR",
        lastName: "YASSER",
        title: "Senior Full-Stack Engineer",
        email: "ammar.yasseer.mohamed@gmail.com",
        phone: "+201012941239",
        location: "Alexandria, Egypt",
        linkedin: "linkedin.com/in/ammar-yasseer",
        github: "github.com/3mmarYasser",
        onlineCV: "resume.ammar-yasseer.com",
        portfolio: "ammar-yasseer.com",
    },

    // Provided verbatim by Ammar.
    summary:
        "Full-Stack Engineer with 6 years building production SaaS platforms in TypeScript. " +
        "I specialize in NestJS + React monorepos (pnpm/Turborepo) on PostgreSQL, with real-time " +
        "features (Socket.io), and I build Arabic-first, RTL-native products end to end. Recent work " +
        "includes a payment-gateway platform, a live-streaming app, and multiple production SaaS " +
        "products — see Selected Projects. Native Arabic, C2 English.",

    // Short, scannable differentiators surfaced near the top.
    focus: [
        "Arabic-first / RTL-native products",
        "NestJS + React monorepos",
        "Real-time (Socket.io)",
        "Multi-tenant SaaS",
    ],

    // Three tiers per Ammar's instruction. Anything outside these lists was
    // intentionally removed (Rust, Go, C++, Java, blockchain, Web3, TensorFlow,
    // PyTorch, chaos engineering, Cassandra, Kafka, Kubernetes) — re-add only if real.
    skills: {
        core: [
            "TypeScript",
            "NestJS",
            "React",
            "Next.js",
            "Node.js",
            "PostgreSQL",
            "Redis",
            "Prisma / TypeORM",
        ],
        strong: [
            "REST / GraphQL API design",
            "Socket.io real-time",
            "Docker",
            "Monorepos (pnpm / Turborepo)",
            "JWT / OAuth 2.0",
            "Multi-tenant SaaS architecture",
        ],
        familiar: [
            "AWS",
            "CI/CD (GitHub Actions)",
            "Python (FastAPI)",
            "React Native",
        ],
    },

    workHistory: [
        {
            // Demoted from "Principal". REVIEW: confirm "Senior" vs "Tech Lead" fits the actual scope.
            title: "Senior Full-Stack Engineer",
            company: "First Code",
            location: "Remote",
            period: "Jun 2025 – Present",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — overlaps the Freelance entry (Jan 2020 – Present).
            responsibilities: [
                "<strong>Led the back-end architecture</strong>, defining service boundaries and standardizing how new services are structured and deployed.",
                "<strong>Built full-stack features</strong> with a React / Next.js front-end and a Node.js / Express back-end.",
                "<strong>Set up CI/CD</strong> with GitHub Actions and established team coding standards and code-review practices.",
                "<strong>Designed the PostgreSQL data model</strong> with indexing strategies and added Redis caching for hot paths. [METRIC: real number or delete]",
                "<strong>Implemented auth and API security</strong> — JWT, rate limiting, and data encryption.",
                "<strong>Mentored developers</strong> and provided architectural guidance through code review.",
                "<strong>Containerized services with Docker</strong> and deployed on AWS. [METRIC: real number or delete]",
                "<strong>Added automated testing</strong> with Jest and Cypress across unit and end-to-end suites.",
            ],
        },
        {
            // Demoted from "Principal".
            title: "Senior Full-Stack Engineer",
            company: "iHealth and Wellness Foundation",
            location: "Remote",
            period: "Feb 2024 – Aug 2025",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — overlaps Freelance (Jan 2020 – Present) and Mensa (Oct 2023 – Dec 2024).
            // REVIEW: the "iHealth & Wellness" project below is listed as contributor — reconcile
            //         the lead-vs-contributor framing between this role and that project.
            responsibilities: [
                "<strong>Led development of the iHealth education platform</strong>, establishing a microservices architecture. [METRIC: real number or delete]",
                "<strong>Built the full stack</strong> with a React / Next.js front-end and a Node.js / Express back-end.",
                "<strong>Collaborated with product, design, and back-end teams</strong> to define technical architecture and feature roadmaps.",
                "<strong>Refactored legacy code</strong> to reduce technical debt and enforce coding standards.",
                "<strong>Built integrations</strong> with third-party APIs and automated key workflows.",
            ],
        },
        {
            // Demoted from "Principal".
            title: "Senior Full-Stack Engineer",
            company: "Freelance (Self-Employed)",
            location: "Remote",
            period: "Jan 2020 – Present",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — this entry runs concurrently with every full-time role above; a
            //         "contract/part-time" label would resolve the timeline conflict.
            responsibilities: [
                "<strong>Designed and built web applications</strong> for a range of clients, owning both front-end and back-end. [METRIC: real number of apps or delete]",
                "<strong>Built modular, responsive React UIs</strong> backed by a reusable component library.",
                "<strong>Implemented back-end services</strong> with NestJS and GraphQL APIs.",
                "<strong>Partnered with client teams</strong> to troubleshoot issues and refine solutions.",
                "<strong>Ran code reviews</strong> to enforce best practices and keep technical debt down.",
                "<strong>Migrated legacy systems</strong> to modern frameworks to improve maintainability. [METRIC: real number of systems or delete]",
            ],
        },
        {
            title: "Full-Stack Developer",
            company: "Mensa Philosophical Circle",
            location: "Remote",
            period: "Oct 2023 – Dec 2024",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — overlaps iHealth (Feb 2024 – Aug 2025) and Freelance (Jan 2020 – Present).
            responsibilities: [
                "<strong>Built an education platform</strong> for institutions with customizable learning-management modules.",
                "<strong>Implemented the back-end</strong> with NestJS and PostgreSQL, including indexing strategies for peak loads.",
                "<strong>Added real-time features</strong> with WebSockets — in-app chat and notifications.",
                "<strong>Designed a multi-tenant architecture</strong> with per-tenant data isolation. [METRIC: real number of institutions or delete]",
                "<strong>Implemented accessibility (WCAG 2.1)</strong> and responsive design across devices.",
            ],
        },
    ],

    // Built from Ammar's real data. Projects WITH live URLs come first (strongest proof).
    // Empty / placeholder links are hidden in the UI rather than shown as dead buttons.
    projects: [
        // --- With live links ---
        {
            name: "Secure-Today",
            description:
                "Website for a security company, with a responsive front-end and a back-end.",
            techStack: ["React", "Node.js"], // REVIEW: confirm stack
            liveUrl: "https://s-today.com/ar",
            repoUrl: "",
        },
        {
            name: "Linkcom Tech",
            description:
                "Corporate website for a technology company, with a modern UI/UX and a scalable back-end.",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "https://www.linkcom.tech/",
            repoUrl: "",
        },
        {
            name: "Kasir Live",
            description:
                "Live-streaming platform with real-time interaction and a scalable back-end.",
            techStack: ["React", "NestJS", "Socket.io"], // REVIEW: confirm stack
            liveUrl: "https://app.kasir.live/en/",
            repoUrl: "",
        },
        {
            name: "iHealth & Wellness",
            description:
                "Health & wellness platform — collaborated on building the platform.",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "https://www.ihealthwellness.org/",
            repoUrl: "",
            role: "Contributor",
        },
        {
            name: "Talab Menu",
            description: "[REVIEW: one-line description of what Talab Menu does]",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "https://talabmenu.com",
            repoUrl: "",
        },
        // --- Described but not yet linked (placeholder links, hidden until filled) ---
        {
            // REVIEW: spelling — "Babylon Gate" vs "Bablone Gate" appears inconsistently; pick one.
            name: "Babylon Gate",
            description:
                "Payment-gateway platform providing a flexible, secure infrastructure for end-to-end electronic payments — a centralized system companies integrate to accept payments across their sites and apps.",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "[LINK or remove]",
            repoUrl: "[LINK or remove]",
        },
        {
            name: "Nestro",
            description:
                "Smart-home control panel for managing connected home devices, with an interactive UI and AI-assisted suggestions.",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "[LINK or remove]",
            repoUrl: "[LINK or remove]",
        },
        {
            name: "Markaz Falasteen",
            nameArabic: "مركز فلسطين",
            description: "Application with a full API back-end.",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "[LINK or remove]",
            repoUrl: "[LINK or remove]",
        },
        {
            name: "Moneeb",
            description: "[REVIEW: one-line description of what Moneeb does]",
            techStack: [], // REVIEW: confirm stack
            liveUrl: "[LINK or remove]",
            repoUrl: "[LINK or remove]",
        },
    ] as Project[],

    education: {
        institution: "May University in Cairo (MUC) — Cairo",
        degree: "Bachelor of Engineering (BE): Computer Engineering",
    },

    languages: [
        {
            name: "Arabic",
            level: "Native language",
            proficiency: 5,
            display: "Native",
        },
        {
            name: "English",
            level: "C2",
            proficiency: 5,
            display: "Proficient",
        },
        {
            name: "Japanese",
            level: "A1",
            proficiency: 1,
            display: "Beginner",
        },
    ],
}
