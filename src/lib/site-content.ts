export type SiteMedia = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null }
export type SiteSpeaker = {
    id: string
    name: string
    designation: string
    biography: string
    photo?: SiteMedia | string | null
    expertise?: { area: string }[] | null
    speakingExperience?: string | null
}
export type SiteEvent = {
    id: string
    title: string
    slug: string
    eventType: string
    format: string
    startDate: string
    endDate?: string | null
    venue: string
    address?: string | null
    summary: string
    description: string
    image?: SiteMedia | string | null
    speakers?: (SiteSpeaker | string)[] | null
    topics?: { topic: string }[] | null
    agenda?: { time: string; item: string }[] | null
    tickets: { name: string; price: number; availableSeats: number; description?: string | null }[]
}
export type SiteProgramme = {
    id: string
    title: string
    slug: string
    category: string
    overview: string
    objectives?: { objective: string }[] | null
    audience: string
    duration: string
    deliveryMethod: string[]
    accreditation?: string | null
    topics?: string[] | null
}

// Switches: set to true to show the data, false to show the "coming soon" notice
const SHOW_SAMPLE_EVENTS = false
const SHOW_PROGRAMMES = true
const SHOW_SAMPLE_SPEAKERS = false

// ---- SAMPLE DATA (events and speakers are still placeholders) ----

const speakers: SiteSpeaker[] = [
    {
        id: "speaker-1",
        name: "Thandi Mokoena",
        designation: "Leadership Development Specialist",
        biography: "Placeholder biography. Replace with the real speaker bio.",
        photo: null,
        expertise: [{ area: "Leadership" }, { area: "Team performance" }],
        speakingExperience: "15 years of keynote and workshop experience.",
    },
    {
        id: "speaker-2",
        name: "Pieter van der Merwe",
        designation: "Organisational Development Consultant",
        biography: "Placeholder biography. Replace with the real speaker bio.",
        photo: null,
        expertise: [{ area: "Change management" }],
        speakingExperience: "Placeholder speaking experience.",
    },
]

// Ticket prices are in ZAR, excluding VAT. One standard booking per event.
const events: SiteEvent[] = [
    {
        id: "event-1",
        title: "Leadership Excellence Summit",
        slug: "leadership-excellence-summit",
        eventType: "Summit",
        format: "In person",
        startDate: "2027-03-18",
        endDate: "2027-03-19",
        venue: "Sandton Convention Centre",
        address: "161 Maude Street, Sandton, Johannesburg",
        summary: "Two days of practical leadership training for managers and executives.",
        description: "Placeholder description.\n\nReplace this with the full event overview.",
        image: null,
        speakers: [speakers[0], speakers[1]],
        topics: [{ topic: "Leading through change" }, { topic: "Building high-performing teams" }],
        agenda: [
            { time: "08:30", item: "Registration and welcome" },
            { time: "09:00", item: "Opening keynote" },
            { time: "11:00", item: "Breakout workshops" },
        ],
        tickets: [{ name: "Standard", price: 15999, availableSeats: 120, description: "Full programme attendance" }],
    },
    {
        id: "event-2",
        title: "Workplace Relations Workshop",
        slug: "workplace-relations-workshop",
        eventType: "Workshop",
        format: "In person",
        startDate: "2027-05-18",
        endDate: "2027-05-20",
        venue: "Gallagher Convention Centre",
        address: "19 Richards Drive, Halfway House, Midrand",
        summary: "A three-day workshop on employee relations, conflict management and compliance.",
        description: "Placeholder description.\n\nReplace this with the full event overview.",
        image: null,
        speakers: [speakers[0]],
        topics: [{ topic: "Conflict management" }, { topic: "Grievance and disciplinary procedures" }],
        agenda: [],
        tickets: [{ name: "Standard", price: 12999, availableSeats: 80, description: "Full programme attendance" }],
    },
]

// ---- REAL PROGRAMMES: edit delivery methods to match what you offer ----

const programmes: SiteProgramme[] = [
    {
        id: "prog-1",
        title: "Sexual Harassment Prevention Training",
        slug: "sexual-harassment-prevention",
        category: "Employee Relations",
        overview: "Equip your people to recognise, prevent and respond to sexual harassment, and build a workplace where everyone feels safe to speak up.",
        topics: ["What counts as sexual harassment", "Employer duties and employee rights", "Reporting and complaint procedures", "Creating a culture of respect"],
        audience: "All employees, managers and HR teams",
        duration: "2 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
    {
        id: "prog-2",
        title: "Diversity, Equity & Inclusion",
        slug: "diversity-equity-inclusion",
        category: "Employee Relations",
        overview: "Build teams where difference is valued and fairness is practised, with practical tools for inclusive decisions, behaviour and policy.",
        topics: ["Understanding bias and its impact", "Anti-discrimination principles", "Inclusive leadership and communication", "Embedding equity in workplace practice"],
        audience: "Leaders, managers, HR practitioners and teams",
        duration: "2 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
    {
        id: "prog-3",
        title: "Conflict Management",
        slug: "conflict-management",
        category: "Employee Relations",
        overview: "Learn why workplace conflict arises and how to resolve it early, fairly and constructively, before it becomes a formal dispute.",
        topics: ["Causes and types of workplace conflict", "Resolution, mediation and negotiation skills", "Managing difficult conversations", "Preventing escalation"],
        audience: "Supervisors, managers and HR officers",
        duration: "3 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
    {
        id: "prog-4",
        title: "Recruitment & Selection",
        slug: "recruitment-selection",
        category: "Employee Relations",
        overview: "Hire with confidence through fair, consistent and legally sound recruitment practices that attract and secure the right people.",
        topics: ["Planning and advertising vacancies", "Structured, fair interviewing", "Avoiding discrimination in selection", "Onboarding and early retention"],
        audience: "HR officers, line managers and hiring panels",
        duration: "2 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
    {
        id: "prog-5",
        title: "Employee Engagement & Motivation",
        slug: "employee-engagement",
        category: "Employee Relations",
        overview: "Understand what drives commitment and performance, and put practical engagement and recognition practices to work in your teams.",
        topics: ["Key drivers of engagement", "Recognition and reward approaches", "Building a positive work environment", "Measuring engagement with surveys"],
        audience: "Managers, team leaders and HR professionals",
        duration: "2 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
    {
        id: "prog-6",
        title: "Compliance & Risk Management",
        slug: "compliance-risk-management",
        category: "Employee Relations",
        overview: "Strengthen your grip on workplace law and procedure, from grievances and discipline to investigations, so risk is managed before it becomes cost.",
        topics: ["Employment law basics and employer responsibilities", "Grievance and disciplinary procedures", "Investigating complaints fairly", "Documentation, reporting and policy development"],
        audience: "HR managers, employee relations specialists and senior managers",
        duration: "3 days",
        deliveryMethod: ["In person", "On site", "Online"],
        accreditation: null,
    },
]

export async function getEvents(limit = 12): Promise<SiteEvent[]> {
    return SHOW_SAMPLE_EVENTS ? events.slice(0, limit) : []
}

export async function getEventBySlug(slug: string): Promise<SiteEvent | null> {
    if (!SHOW_SAMPLE_EVENTS) return null
    return events.find((event) => event.slug === slug) ?? null
}

export async function getEventById(id: string): Promise<SiteEvent | null> {
    if (!SHOW_SAMPLE_EVENTS) return null
    return events.find((event) => event.id === id) ?? null
}

export async function getProgrammes(limit = 30): Promise<SiteProgramme[]> {
    return SHOW_PROGRAMMES ? programmes.slice(0, limit) : []
}

export async function getSpeakers(limit = 20): Promise<SiteSpeaker[]> {
    return SHOW_SAMPLE_SPEAKERS ? speakers.slice(0, limit) : []
}

export function mediaUrl(media: SiteMedia | string | null | undefined, fallback: string) {
    return typeof media === "object" && media?.url ? media.url : fallback
}

export function formatEventDate(value: string) {
    return new Intl.DateTimeFormat("en-ZA", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(value))
}