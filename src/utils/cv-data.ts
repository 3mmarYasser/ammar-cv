// Single source of truth for the resume.
// Project descriptions and tech stacks were sourced from Ammar's actual repos
// under C:\Users\entar\WebstormProjects (and the live sites), so they reflect
// real work rather than guesses. Overlapping job dates are still flagged with
// `// REVIEW:` notes for Ammar to confirm.

export interface Project {
    name: string
    /** Arabic display name, rendered RTL when present. */
    nameArabic?: string
    description: string
    techStack: string[]
    /** A real https URL shows a "View live" link; "" hides it. */
    liveUrl: string
    repoUrl: string
    /** Honest framing when Ammar was a contributor rather than sole owner. */
    role?: string
}

export const cvData = {
    personal: {
        firstName: "AMMAR",
        lastName: "YASSER",
        title: "Principal Full-Stack Engineer",
        email: "ammar.yasseer.mohamed@gmail.com",
        phone: "+201012941239",
        location: "Egypt",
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

    // Short, strong positioning statements (rendered as chips near the top).
    focus: [
        "6+ years full-stack",
        "Production SaaS platforms",
        "Payment & live-streaming platforms",
        "Cloud-native on AWS",
    ],

    // Three tiers. Core = daily; Strong = confident, regular use (AWS lives here);
    // Familiar = used on real projects but not day-to-day.
    skills: {
        core: [
            "TypeScript",
            "JavaScript (ES6+)",
            "NestJS",
            "Node.js",
            "Express",
            "React",
            "Next.js",
            "PostgreSQL",
            "Redis",
            "Prisma / TypeORM",
        ],
        strong: [
            "AWS",
            "REST / GraphQL API design",
            "Socket.io / WebSockets",
            "Microservices & event-driven architecture",
            "Docker",
            "Multi-tenant SaaS",
            "Monorepos (pnpm / Turborepo)",
            "JWT / OAuth 2.0",
            "MongoDB",
            "CI/CD (GitHub Actions)",
            "System design",
        ],
        familiar: [
            "Python (FastAPI / Django)",
            "React Native",
            "Flutter",
            "Vue.js",
            "Angular",
            "gRPC",
            "Elasticsearch",
            "RabbitMQ",
            "Kafka",
            "Kubernetes",
            "Terraform / IaC",
            "GCP / Azure",
            "ML / AI (TensorFlow, PyTorch)",
            "Blockchain / Web3",
            "Monitoring (Grafana / Sentry)",
        ],
    },

    workHistory: [
        {
            title: "Principal Full-Stack Engineer",
            company: "First Code",
            location: "Remote",
            period: "Jun 2025 – Present",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — overlaps the Freelance entry (Jan 2020 – Present).
            responsibilities: [
                "<strong>Led the back-end architecture</strong>, defining service boundaries and standardizing how new services are structured and deployed.",
                "<strong>Built full-stack features</strong> with a React / Next.js front-end and a Node.js / Express back-end.",
                "<strong>Set up CI/CD</strong> with GitHub Actions and established team coding standards and code-review practices.",
                "<strong>Designed the PostgreSQL data model</strong> with indexing strategies and added Redis caching to speed up hot paths.",
                "<strong>Implemented auth and API security</strong> — JWT, rate limiting, and data encryption.",
                "<strong>Mentored developers</strong> and provided architectural guidance through code review.",
                "<strong>Containerized services with Docker</strong> and deployed them on AWS.",
                "<strong>Added automated testing</strong> with Jest and Cypress across unit and end-to-end suites.",
            ],
        },
        {
            title: "Principal Full-Stack Engineer",
            company: "iHealth and Wellness Foundation",
            location: "Remote",
            period: "Feb 2024 – Aug 2025",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — overlaps Freelance (Jan 2020 – Present) and Mensa (Oct 2023 – Dec 2024).
            responsibilities: [
                "<strong>Led development of the iHealth education platform</strong>, establishing a microservices architecture.",
                "<strong>Built the full stack</strong> with a React / Next.js front-end and a Node.js / Express back-end.",
                "<strong>Collaborated with product, design, and back-end teams</strong> to define technical architecture and feature roadmaps.",
                "<strong>Refactored legacy code</strong> to reduce technical debt and enforce coding standards.",
                "<strong>Built integrations</strong> with third-party APIs and automated key workflows.",
            ],
        },
        {
            title: "Principal Full-Stack Engineer",
            company: "Freelance (Self-Employed)",
            location: "Remote",
            period: "Jan 2020 – Present",
            // REVIEW: overlapping dates, confirm or relabel (e.g. contract/part-time)
            //         — this entry runs concurrently with every full-time role above.
            responsibilities: [
                "<strong>Designed and built web applications</strong> for a range of clients, owning both front-end and back-end.",
                "<strong>Built modular, responsive React UIs</strong> backed by a reusable component library.",
                "<strong>Implemented back-end services</strong> with NestJS and GraphQL APIs.",
                "<strong>Partnered with client teams</strong> to troubleshoot issues and refine solutions.",
                "<strong>Ran code reviews</strong> to enforce best practices and keep technical debt down.",
                "<strong>Migrated legacy systems</strong> to modern frameworks to improve maintainability.",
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
                "<strong>Designed a multi-tenant architecture</strong> with per-tenant data isolation so each institution ran on its own isolated configuration.",
                "<strong>Implemented accessibility (WCAG 2.1)</strong> and responsive design across devices.",
            ],
        },
    ],

    // Descriptions + stacks sourced from Ammar's real repos / live sites.
    // Projects with a live URL come first.
    projects: [
        // --- With live links ---
        {
            name: "Secure-Today",
            description:
                "Bilingual (Arabic / English) corporate site for an integrated security & safety company — fire protection, surveillance, access control, and smart-building systems.",
            techStack: ["Next.js", "TypeScript", "i18n (AR/EN)"],
            liveUrl: "https://s-today.com/ar",
            repoUrl: "",
        },
        {
            name: "Linkcom Tech",
            description:
                "Multilingual marketing site for a technology-solutions company, with a modern, animated, content-driven UI.",
            techStack: ["Remix", "React", "i18next"],
            liveUrl: "https://www.linkcom.tech/",
            repoUrl: "",
        },
        {
            name: "Kasir Live",
            description:
                "Social live-streaming and short-video platform with real-time audience interaction — live broadcasts, voice rooms, challenges, and a gifting/rewards system.",
            techStack: ["Next.js", "Laravel", "Redux"],
            liveUrl: "https://app.kasir.live/en/",
            repoUrl: "",
        },
        {
            name: "iHealth & Wellness",
            description:
                "Platform for a health-and-wellness foundation — public-facing site and member features with online payments. Contributed as part of the build team.",
            techStack: ["React", "Stripe"],
            liveUrl: "https://www.ihealthwellness.org/",
            repoUrl: "",
            role: "Contributor",
        },
        {
            name: "Talab Menu",
            description:
                "Smart restaurant platform: customers scan a QR code to browse the menu, order, and pay at the table, while owners run everything from a central dashboard with kitchen-order routing.",
            techStack: ["Next.js", "TypeScript"],
            liveUrl: "https://talabmenu.com",
            repoUrl: "",
        },
        // --- Not yet linked (add a URL to surface a live button) ---
        {
            // REVIEW: brand/spelling — no repo is literally named "Babylon Gate"; this stack is from
            //         the nivo-pay payment-gateway repo (nivo-pay + nivo-pay-api). Confirm the name.
            name: "Babylon Gate",
            description:
                "Payment-gateway platform providing a secure, flexible infrastructure for end-to-end electronic payments — a centralized system companies integrate to accept payments across their sites and apps, with a merchant dashboard.",
            techStack: ["Next.js", "NestJS", "TypeORM", "PostgreSQL"],
            liveUrl: "",
            repoUrl: "",
        },
        {
            name: "Nestro",
            description:
                "Smart-home control panel for managing connected devices, with an interactive dashboard and AI-assisted automation suggestions.",
            techStack: ["Next.js", "Firebase", "AI SDK"],
            liveUrl: "",
            repoUrl: "",
        },
        {
            name: "Markaz Falasteen",
            nameArabic: "مركز فلسطين",
            description:
                "Multi-tenant management platform for a humanitarian organization, with a Flutter mobile app and a REST API back-end.",
            techStack: ["Flutter", "REST API", "Multi-tenant"],
            liveUrl: "",
            repoUrl: "",
        },
        {
            name: "Moneeb",
            nameArabic: "منيب",
            description:
                "A delegated-Umrah marketplace: requesters book an Umrah on behalf of a beneficiary and providers in Mecca fulfill it — built as a pnpm / Turborepo monorepo with real-time updates.",
            techStack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Socket.io"],
            liveUrl: "",
            repoUrl: "",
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
