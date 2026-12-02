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
}

// ---- PLACEHOLDER DATA: replace with your real content ----
// Set to true to show the sample data again while testing
const SHOW_SAMPLE_EVENTS = false
const SHOW_SAMPLE_PROGRAMMES = false
const SHOW_SAMPLE_SPEAKERS = false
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
        address: "Sandton, Johannesburg",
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
        tickets: [
            { name: "Standard", price: 3500, availableSeats: 120, description: "General admission" },
            { name: "VIP", price: 6500, availableSeats: 30, description: "Front seating and networking dinner" },
        ],
    },
    {
        id: "event-2",
        title: "Workplace Wellness Workshop",
        slug: "workplace-wellness-workshop",
        eventType: "Workshop",
        format: "Hybrid",
        startDate: "2027-05-06",
        endDate: null,
        venue: "Cape Town International Convention Centre",
        address: "Cape Town",
        summary: "A one-day workshop on employee wellbeing and productivity.",
        description: "Placeholder description.\n\nReplace this with the full event overview.",
        image: null,
        speakers: [speakers[0]],
        topics: [{ topic: "Burnout prevention" }, { topic: "Healthy workplace culture" }],
        agenda: [],
        tickets: [{ name: "Standard", price: 1800, availableSeats: 80, description: "General admission" }],
    },
]

const programmes: SiteProgramme[] = [
    {
        id: "prog-1",
        title: "Supervisory Skills Programme",
        slug: "supervisory-skills",
        category: "Leadership",
        overview: "Placeholder overview. Replace with the real programme description.",
        objectives: [{ objective: "Lead teams with confidence" }, { objective: "Manage performance fairly" }],
        audience: "New and aspiring supervisors",
        duration: "3 days",
        deliveryMethod: ["In person", "On site"],
        accreditation: null,
    },
    {
        id: "prog-2",
        title: "Effective Communication at Work",
        slug: "effective-communication",
        category: "Professional skills",
        overview: "Placeholder overview. Replace with the real programme description.",
        objectives: [{ objective: "Communicate clearly and professionally" }],
        audience: "All staff",
        duration: "1 day",
        deliveryMethod: ["In person", "Online"],
        accreditation: null,
    },
    {
        id: "prog-3",
        title: "Change Management Essentials",
        slug: "change-management",
        category: "Organisational development",
        overview: "Placeholder overview. Replace with the real programme description.",
        objectives: [{ objective: "Guide teams through change" }],
        audience: "Managers and HR professionals",
        duration: "2 days",
        deliveryMethod: ["In person"],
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
    return SHOW_SAMPLE_PROGRAMMES ? programmes.slice(0, limit) : []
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