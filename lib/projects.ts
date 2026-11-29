/**
 * Single source of truth for every portfolio project on the site.
 *
 * To add a project:
 *   1. Add an entry to `projects` below (slug must be unique).
 *   2. Add its slug to the `slugs` list of the section it belongs to in `sections`.
 * Nothing else needs to change; pages render sections through components/portfolio/*.
 */

export type Discipline = "storyboards" | "animation" | "editing" | "social"

export type ProjectVideo =
  /** `hash`: privacy hash of an unlisted video (vimeo.com/<id>/<hash>), sent as the embed's `h` parameter. */
  | { provider: "vimeo"; id: string; hash?: string }
  | { provider: "file"; src: string }

export type Project = {
  /** Unique, URL-safe id. Also the thumbnail filename for Vimeo-sourced thumbs (public/portfolio/thumbs/<slug>.jpg). */
  slug: string
  /** Title shown on the card. */
  title: string
  client?: string
  agency?: string
  /** What Will did on the project. Shown with the client in the caption under each card title. */
  roles: string[]
  discipline: Discipline
  year?: number
  /** Short line shown under the title on cards. May be "" (storyboard cards render an empty line). */
  description: string
  /** Label shown in the badge on featured cards (e.g. "Motion Graphics"). */
  category?: string
  /** Card image. A .mp4 path is rendered as a paused first frame (social cards). */
  thumbnail: string
  /** Image alt text. If it's just the title, projectImageAlt() builds a descriptive one from the data. */
  alt: string
  /** CSS object-position for the card image, when the default center crop cuts off faces or key text. */
  thumbnailPosition?: string
  /** Muted loop that plays while the card is hovered. */
  previewVideo?: string
  /** If present, the modal plays this instead of showing `images`. */
  video?: ProjectVideo
  /** Pages shown in the modal when there is no video. */
  images?: string[]
  /** Storyboards: visible caption under the card title. */
  hoverText?: string
  /** Vimeo oEmbed `upload_date`, verbatim ("YYYY-MM-DD HH:mm:ss", Vimeo account time). */
  vimeoUploadDate?: string
  /** Vimeo oEmbed `duration`, in seconds. */
  durationSeconds?: number
}

export const projects: Project[] = [
  // ───────────────────────────── Storyboards ─────────────────────────────
  {
    slug: "red-bull-bgw-storyboards",
    title: "Red Bull - BGW",
    client: "Red Bull",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Film",
    description: "",
    thumbnail: "/portfolio/BGW_panels_final_web.jpg",
    alt: "Red Bull Boston's Got Wings storyboard panels by Will Samatis",
    images: ["/portfolio/BGW_panels_final_web.jpg"],
    hoverText: "Red Bull's \"Boston's Got Wings\" campaign with Rajon Rondo",
  },
  {
    slug: "reebok-boxing",
    title: "Reebok - Boxing",
    client: "Reebok",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Film",
    description: "",
    thumbnail: "/portfolio/gearing-up.jpg",
    alt: "Reebok - Boxing",
    images: ["/portfolio/gearing-up.jpg", "/portfolio/gearing-up-page2.jpg"],
    hoverText: "Concept boards for Reebok, created as part of a series of short films used in product promotion",
  },
  {
    slug: "necro-gore-storyboards",
    title: "Necro - Gore",
    client: "Necro",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Animation",
    description: "",
    thumbnail: "/portfolio/necro-gore.jpg",
    alt: "Necro - Gore",
    images: ["/portfolio/necro-gore.jpg"],
    hoverText: "The animated music video for Gore by music artist Necro",
  },
  {
    slug: "subway-finding-dory",
    title: "Subway - Finding Dory",
    client: "Subway",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Film",
    description: "",
    thumbnail: "/portfolio/subway-p1.png",
    alt: "Subway - Finding Dory",
    images: ["/portfolio/subway-p1.png", "/portfolio/subway-p2.png"],
    hoverText: "Director boards for a Subway commercial promoting their Finding Dory special",
  },
  {
    slug: "red-bull-creation",
    title: "Red Bull - Creation",
    client: "Red Bull",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Film",
    description: "",
    thumbnail: "/portfolio/RB-creations-th.jpg",
    alt: "Red Bull - Creation",
    images: ["/portfolio/RB-creations-00.jpg"],
    hoverText: "Concept boards for Red Bull's Creation series, featuring makers from around the US",
  },
  {
    slug: "cancer-research-institute",
    title: "Cancer Research Institute",
    client: "Cancer Research Institute",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Motion Graphics",
    description: "",
    thumbnail: "/portfolio/cri-1.png",
    alt: "Cancer Research Institute",
    images: [
      "/portfolio/cri-1.png",
      "/portfolio/cri-2.png",
      "/portfolio/cri-3.png",
      "/portfolio/cri-4.png",
      "/portfolio/cri-5.png",
      "/portfolio/cri-6.png",
    ],
    hoverText: "Drawn and animated for the Cancer Research Institute as an informational demo video",
  },
  {
    slug: "andover-innovation",
    title: "Andover Innovation",
    client: "The Andover Companies",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Motion Graphics",
    description: "",
    thumbnail: "/portfolio/Andover_th.jpg",
    alt: "Andover Innovation",
    images: [
      "/portfolio/Andover_p01.jpg",
      "/portfolio/Andover_p02.jpg",
      "/portfolio/Andover_p03.jpg",
      "/portfolio/Andover_p04.jpg",
    ],
    hoverText: "Designed and animated as a marketing piece for The Andover Companies",
  },
  {
    slug: "beacon-mutual-storyboards",
    title: "Beacon Mutual",
    client: "Beacon Mutual Insurance",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Animation",
    description: "",
    thumbnail: "/portfolio/BeaQuick_th.jpg",
    alt: "Beacon Mutual",
    images: [
      "/portfolio/BeaQuick_01.jpg",
      "/portfolio/BeaQuick_02.jpg",
      "/portfolio/BeaQuick_03.jpg",
      "/portfolio/BeaQuick_04.jpg",
    ],
    hoverText: "Promoting Beacon Mutual Insurance's BeaQuick platform",
  },
  {
    slug: "northeastern-university",
    title: "Northeastern University",
    client: "Northeastern University",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Animation",
    description: "",
    thumbnail: "/portfolio/NEU_th.jpg",
    alt: "Northeastern University",
    images: [
      "/portfolio/NEU_02.jpg",
      "/portfolio/NEU_03.jpg",
      "/portfolio/NEU_04.jpg",
      "/portfolio/NEU_05.jpg",
      "/portfolio/NEU_06.jpg",
      "/portfolio/NEU_07.jpg",
      "/portfolio/NEU_08.jpg",
    ],
    hoverText: "An internal film and animation piece promoting harassment awareness",
  },
  {
    slug: "found-money",
    title: "Found Money",
    agency: "MORE Advertising",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Animation",
    description: "",
    thumbnail: "/portfolio/FoundMoney_01.jpg",
    alt: "Found Money",
    images: ["/portfolio/FoundMoney_01.jpg", "/portfolio/FoundMoney_02.jpg"],
    hoverText: "A video developed with MORE Advertising, promoting the Found Money government program.",
  },
  {
    slug: "diebold-nixdorf",
    title: "Diebold Nixdorf",
    client: "Diebold Nixdorf",
    roles: ["Storyboards"],
    discipline: "storyboards",
    category: "Motion Graphics",
    description: "",
    thumbnail: "/portfolio/DN_p01.jpg",
    alt: "Diebold Nixdorf",
    images: ["/portfolio/DN_p01.jpg", "/portfolio/DN_p02.jpg", "/portfolio/DN_p03.jpg"],
    hoverText: "A video to promote Diebold Nixdorf's Vynamic Retail Platform.",
  },

  // ───────────────────────────── Animation ─────────────────────────────
  {
    slug: "innovation",
    title: "Innovation",
    client: "The Andover Companies",
    roles: ["Motion Graphics"],
    discipline: "animation",
    category: "Motion Graphics",
    description: "A design piece using the movement of shapes and text to tell a story.",
    thumbnail: "/portfolio/thumbs/innovation.jpg",
    alt: "Innovation",
    previewVideo: "/videos/innovation-preview.mp4",
    video: { provider: "vimeo", id: "1107190955" },
    vimeoUploadDate: "2025-08-04 15:22:16",
    durationSeconds: 55,
  },
  {
    slug: "under-armour-fit-series",
    title: "Under Armour Fit Series",
    client: "Under Armour",
    roles: ["Visual Effects"],
    discipline: "animation",
    category: "Visual Effects",
    description: "3D Modeling, compositing, and animation design for product promo.",
    thumbnail: "/portfolio/thumbs/under-armour-fit-series.jpg",
    alt: "Under Armour Fit Series",
    previewVideo: "/videos/ua-mens-fit-preview.mp4",
    video: { provider: "vimeo", id: "164464186" },
    vimeoUploadDate: "2016-04-27 15:04:50",
    durationSeconds: 45,
  },
  {
    slug: "jassby-bells",
    title: "Jassby Bells",
    client: "Jassby",
    roles: ["2D Animation"],
    discipline: "animation",
    category: "2D Animation",
    description: "Music Video produced as a holiday promotion for the Jassby app.",
    thumbnail: "/portfolio/thumbs/jassby-bells.jpg",
    alt: "Jassby Bells",
    previewVideo: "/videos/jassby-bells-preview.mp4",
    video: { provider: "vimeo", id: "1107202656" },
    vimeoUploadDate: "2025-08-04 16:03:42",
    durationSeconds: 36,
  },
  {
    slug: "solidworks-design",
    title: "SolidWorks Design",
    client: "SolidWorks",
    roles: ["Visual Effects"],
    discipline: "animation",
    category: "Visual Effects",
    description: "Roto, animation, and time ramping effects on clips used for a marketing series.",
    thumbnail: "/portfolio/thumbs/solidworks-design.jpg",
    alt: "SolidWorks Design",
    previewVideo: "/videos/solidworks-design-preview.mp4",
    video: { provider: "vimeo", id: "1107211380" },
    vimeoUploadDate: "2025-08-04 16:34:42",
    durationSeconds: 38,
  },
  {
    slug: "womens-fit-collection",
    title: "Women's Fit Collection",
    client: "Under Armour",
    roles: ["Visual Effects"],
    discipline: "animation",
    category: "Visual Effects",
    description: "Environmental effects, as well as 3D Modeling, compositing, and animation.",
    thumbnail: "/portfolio/thumbs/womens-fit-collection.jpg",
    alt: "Women's Fit Collection",
    previewVideo: "/videos/womens-fit-collection-preview.mp4",
    video: { provider: "vimeo", id: "1107215919" },
    vimeoUploadDate: "2025-08-04 16:52:52",
    durationSeconds: 45,
  },
  {
    slug: "promoboxx",
    title: "Promoboxx",
    client: "Promoboxx",
    roles: ["Motion Graphics"],
    discipline: "animation",
    category: "Motion Graphics",
    description: "Infographic video produced to promote company growth.",
    thumbnail: "/portfolio/thumbs/promoboxx.jpg",
    alt: "Promoboxx",
    previewVideo: "/videos/promoboxx-preview.mp4",
    video: { provider: "vimeo", id: "183907502" },
    vimeoUploadDate: "2016-09-22 17:54:57",
    durationSeconds: 115,
  },
  {
    slug: "bostons-got-wings",
    title: "Boston's Got Wings",
    client: "Red Bull",
    roles: ["Motion Graphics"],
    discipline: "animation",
    category: "Motion Graphics",
    description: "Kinetic type and motion graphics design to promote BGW.",
    thumbnail: "/portfolio/bostons-got-wings.jpg",
    alt: "Boston's Got Wings",
    previewVideo: "/videos/bostons-got-wings-preview.mp4",
    video: { provider: "vimeo", id: "92287203" },
    vimeoUploadDate: "2014-04-17 18:34:05",
    durationSeconds: 51,
  },
  {
    // Vimeo oEmbed returns no upload_date/duration/thumbnail for this video (restricted).
    slug: "surface-pro",
    title: "Surface Pro",
    client: "Microsoft",
    roles: ["Motion Graphics"],
    discipline: "animation",
    category: "Motion Graphics",
    description: "Promotional video designed and animated for internal use.",
    thumbnail: "/portfolio/surface-pro-thumb.jpg",
    alt: "Surface Pro",
    previewVideo: "/videos/surface-pro-preview.mp4",
    video: { provider: "vimeo", id: "102261960" },
  },
  {
    slug: "necro-gore",
    title: "Necro 'GORE'",
    client: "Necro",
    roles: ["2D Animation"],
    discipline: "animation",
    category: "2D Animation",
    description: "Music video produced using 2D animation.",
    thumbnail: "/portfolio/GORE-thumb.jpg",
    alt: "Necro 'GORE'",
    previewVideo: "/videos/necro-gore-preview.mp4",
    video: { provider: "vimeo", id: "62319684" },
    vimeoUploadDate: "2013-03-21 02:20:01",
    durationSeconds: 180,
  },
  {
    slug: "walker-bot",
    title: "Walker Bot",
    roles: ["3D Animation"],
    discipline: "animation",
    category: "3D Animation",
    description: "Music video mixing a blend of 2D and 3D animation.",
    thumbnail: "/portfolio/thumbs/walker-bot.jpg",
    alt: "Walker Bot",
    previewVideo: "/videos/walker-bot-preview.mp4",
    video: { provider: "vimeo", id: "38568243" },
    vimeoUploadDate: "2012-03-15 09:22:33",
    durationSeconds: 111,
  },
  {
    slug: "earn-it",
    title: "Earn It",
    client: "Jassby",
    roles: ["2D Animation"],
    discipline: "animation",
    category: "2D Animation",
    description: "Music video produced to promote the Jassby app.",
    thumbnail: "/portfolio/thumbs/earn-it.jpg",
    alt: "Earn It",
    previewVideo: "/videos/earn-it-preview.mp4",
    video: { provider: "vimeo", id: "1107450631" },
    vimeoUploadDate: "2025-08-05 11:28:19",
    durationSeconds: 34,
  },
  {
    slug: "do-the-kind-thing",
    title: "Do the KIND Thing",
    client: "KIND",
    roles: ["Motion Graphics"],
    discipline: "animation",
    category: "Motion Graphics",
    description: "Typography animation supplementing live footage.",
    thumbnail: "/portfolio/KIND-thumb.jpg",
    alt: "Do the KIND Thing",
    previewVideo: "/videos/kind-thing-preview.mp4",
    video: { provider: "vimeo", id: "1107491496" },
    vimeoUploadDate: "2025-08-05 13:33:28",
    durationSeconds: 69,
  },
  {
    slug: "holiday-card",
    title: "Holiday Card",
    client: "American Tower",
    roles: ["2D Animation"],
    discipline: "animation",
    category: "2D Animation",
    description: "Holiday card using 2D animation.",
    thumbnail: "/portfolio/thumbs/holiday-card.jpg",
    alt: "Holiday Card",
    previewVideo: "/videos/holiday-card-preview.mp4",
    video: { provider: "vimeo", id: "1107508650" },
    vimeoUploadDate: "2025-08-05 14:32:00",
    durationSeconds: 50,
  },
  {
    slug: "jassby-logo",
    title: "Jassby",
    client: "Jassby",
    roles: ["Logo Animation"],
    discipline: "animation",
    category: "Logo Animation",
    description: "Designed for and used as the Jassby brand identity.",
    thumbnail: "/portfolio/thumbs/jassby-logo.jpg",
    alt: "Jassby",
    previewVideo: "/videos/jassby-logo-preview.mp4",
    video: { provider: "vimeo", id: "1109373008" },
    vimeoUploadDate: "2025-08-12 10:53:40",
    durationSeconds: 7,
  },
  {
    slug: "timepayment-logo",
    title: "TimePayment",
    client: "TimePayment",
    roles: ["Logo Animation"],
    discipline: "animation",
    category: "Logo Animation",
    description: "Designed for TimePayment media branding.",
    thumbnail: "/portfolio/thumbs/timepayment-logo.jpg",
    alt: "TimePayment",
    previewVideo: "/videos/timepayment-logo-preview.mp4",
    video: { provider: "vimeo", id: "1109371431" },
    vimeoUploadDate: "2025-08-12 10:48:03",
    durationSeconds: 10,
  },
  {
    slug: "coverys-logo",
    title: "Coverys",
    client: "Coverys",
    roles: ["Logo Animation"],
    discipline: "animation",
    category: "Logo Animation",
    description: "Designed for Coverys marketing materials.",
    thumbnail: "/portfolio/thumbs/coverys-logo.jpg",
    alt: "Coverys",
    previewVideo: "/videos/coverys-logo-preview.mp4",
    video: { provider: "vimeo", id: "1109373843" },
    vimeoUploadDate: "2025-08-12 10:56:33",
    durationSeconds: 10,
  },
  {
    slug: "modo-labs-logo",
    title: "Modo Labs",
    client: "Modo Labs",
    roles: ["Logo Animation"],
    discipline: "animation",
    category: "Logo Animation",
    description: "Bumper created for Modo Labs.",
    thumbnail: "/portfolio/thumbs/modo-labs-logo.jpg",
    alt: "Modo Labs",
    previewVideo: "/videos/modo-labs-logo-preview.mp4",
    video: { provider: "vimeo", id: "1109380828" },
    vimeoUploadDate: "2025-08-12 11:19:10",
    durationSeconds: 12,
  },

  // ───────────────────────────── Editing ─────────────────────────────
  {
    slug: "colonial-mills",
    title: "Colonial Mills",
    client: "Beacon Mutual Insurance",
    roles: ["Editor"],
    discipline: "editing",
    category: "Documentary",
    description: "A look into the historical relationship between Beacon Mutual Insurance and their client Colonial Mills.",
    thumbnail: "/portfolio/colonial.jpg",
    alt: "Colonial Mills",
    previewVideo: "/videos/colonial-preview.mp4",
    video: { provider: "vimeo", id: "1110352278" },
    vimeoUploadDate: "2025-08-15 13:31:40",
    durationSeconds: 182,
  },
  {
    slug: "midrex-recruitment",
    title: "Midrex Recruitment",
    client: "Midrex",
    roles: ["Editor"],
    discipline: "editing",
    category: "Documentary",
    description: "Highlighting the benefits and culture of working at Midrex for potential recruits.",
    thumbnail: "/portfolio/midrex-recruiting.jpg",
    alt: "Midrex Recruitment",
    previewVideo: "/videos/midrex-recruit-preview.mp4",
    video: { provider: "vimeo", id: "1110339145" },
    vimeoUploadDate: "2025-08-15 12:41:30",
    durationSeconds: 197,
  },
  {
    slug: "gwk-50th-anniversary",
    title: "GW&K 50th Anniversary",
    client: "GW&K",
    roles: ["Editor"],
    discipline: "editing",
    category: "Documentary",
    description: "Celebrating the firm's 50 years in business through personal interviews.",
    thumbnail: "/portfolio/gwk50.jpg",
    alt: "GW&K 50th Anniversary",
    previewVideo: "/videos/gwk50-preview.mp4",
    video: { provider: "vimeo", id: "1110982458" },
    vimeoUploadDate: "2025-08-18 10:40:16",
    durationSeconds: 187,
  },
  {
    slug: "converse-newline",
    title: "Converse Newline",
    client: "Converse",
    roles: ["Editor"],
    discipline: "editing",
    category: "Corporate",
    description: "Internal sizzle reel showcasing global retail location setups.",
    thumbnail: "/portfolio/converse-newline.jpg",
    alt: "Converse Newline",
    previewVideo: "/videos/converse-newline-preview.mp4",
    video: { provider: "vimeo", id: "1110477031" },
    vimeoUploadDate: "2025-08-16 02:28:01",
    durationSeconds: 120,
  },
  {
    slug: "midrex-40-years",
    title: "Celebrating 40 Years",
    client: "Midrex",
    roles: ["Editor"],
    discipline: "editing",
    category: "Corporate",
    description: "Showcasing Midrex's 40 years of evolution as a company.",
    thumbnail: "/portfolio/midrex40.jpg",
    alt: "Celebrating 40 Years",
    previewVideo: "/videos/midrex40-preview.mp4",
    video: { provider: "vimeo", id: "1162616542" },
    vimeoUploadDate: "2026-02-06 12:54:14",
    durationSeconds: 242,
  },
  {
    slug: "new-england-council",
    title: "New England Council",
    client: "New England Council",
    roles: ["Editor"],
    discipline: "editing",
    category: "Advertising",
    description: "Promotional video for the New England Council.",
    thumbnail: "/portfolio/necouncil.jpg",
    alt: "New England Council",
    previewVideo: "/videos/necouncil-preview.mp4",
    video: { provider: "vimeo", id: "1110339347" },
    vimeoUploadDate: "2025-08-15 12:42:16",
    durationSeconds: 211,
  },
  {
    slug: "the-cooperative-bank",
    title: "The Cooperative Bank",
    client: "The Cooperative Bank",
    roles: ["Editor"],
    discipline: "editing",
    category: "Advertising",
    description: "General brand ad for TCB.",
    thumbnail: "/portfolio/tcbgeneral.jpg",
    alt: "The Cooperative Bank",
    previewVideo: "/videos/tcbgeneral-preview.mp4?v=2",
    video: { provider: "vimeo", id: "1162593876" },
    vimeoUploadDate: "2026-02-06 11:34:41",
    durationSeconds: 30,
  },

  // ───────────────────────────── Political (Editing page) ─────────────────────────────
  // 2026 midterm spots cut for Counsel Media. Owner-supplied intake: candidate, title, race.
  {
    slug: "political-prayer",
    title: "Prayer",
    client: "Abdul El-Sayed",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Michigan US Senate",
    thumbnail: "/portfolio/thumbs/political-prayer.jpg",
    alt: "Still from 'Prayer', a 2026 Abdul El-Sayed US Senate ad",
    previewVideo: "/videos/political-prayer-preview.mp4",
    video: { provider: "vimeo", id: "1251088142", hash: "97b4b1834b" },
    vimeoUploadDate: "2026-11-29 15:28:46",
    durationSeconds: 30,
  },
  {
    slug: "political-pants-on-fire",
    title: "Pants On Fire",
    client: "Abdul El-Sayed",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Michigan US Senate",
    thumbnail: "/portfolio/thumbs/political-pants-on-fire.jpg",
    alt: "Still from 'Pants On Fire', a 2026 Abdul El-Sayed US Senate ad",
    previewVideo: "/videos/political-pants-on-fire-preview.mp4",
    video: { provider: "vimeo", id: "1251088143", hash: "1e3f7cd3fd" },
    vimeoUploadDate: "2026-11-29 15:28:46",
    durationSeconds: 15,
  },
  {
    slug: "political-ai",
    title: "AI",
    client: "Dan Osborn",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Nebraska US Senate",
    thumbnail: "/portfolio/thumbs/political-ai.jpg",
    alt: "Still from 'AI', a 2026 Dan Osborn US Senate ad",
    previewVideo: "/videos/political-ai-preview.mp4",
    video: { provider: "vimeo", id: "1251088157", hash: "ae01b97da2" },
    vimeoUploadDate: "2026-11-29 15:28:49",
    durationSeconds: 15,
  },
  {
    slug: "political-dads",
    title: "Dads",
    client: "Dan Osborn",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Nebraska US Senate",
    thumbnail: "/portfolio/thumbs/political-dads.jpg",
    alt: "Still from 'Dads', a 2026 Dan Osborn US Senate ad",
    previewVideo: "/videos/political-dads-preview.mp4",
    video: { provider: "vimeo", id: "1251088156", hash: "c5eaf8677b" },
    vimeoUploadDate: "2026-11-29 15:28:49",
    durationSeconds: 30,
  },
  {
    slug: "political-healthcare-access",
    title: "Healthcare Access",
    client: "Government That Works PAC",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Mississippi US Senate · supporting Scott Colom",
    thumbnail: "/portfolio/thumbs/political-healthcare-access.jpg",
    alt: "Still from 'Healthcare Access', a 2026 Government That Works PAC ad supporting Scott Colom for US Senate",
    previewVideo: "/videos/political-healthcare-access-preview.mp4",
    video: { provider: "vimeo", id: "1251088141", hash: "eacfd9cde0" },
    vimeoUploadDate: "2026-11-29 15:28:46",
    durationSeconds: 30,
  },
  {
    slug: "political-yes-on-9",
    title: "Yes On 9",
    client: "Jake Auchincloss",
    agency: "Counsel Media",
    roles: ["Editor", "Motion Graphics"],
    discipline: "editing",
    year: 2026,
    category: "Political",
    description: "Massachusetts Ballot Question 9",
    thumbnail: "/portfolio/thumbs/political-yes-on-9.jpg",
    alt: "Still from 'Yes On 9', a 2026 Jake Auchincloss ad for Massachusetts Ballot Question 9",
    // Keep the lower-third super in frame on the 2:1 mobile crop.
    thumbnailPosition: "center bottom",
    previewVideo: "/videos/political-yes-on-9-preview.mp4",
    video: { provider: "vimeo", id: "1251088145", hash: "1297179003" },
    vimeoUploadDate: "2026-11-29 15:28:46",
    durationSeconds: 30,
  },

  // ───────────────────────────── Social (Editing page) ─────────────────────────────
  {
    slug: "social-beacon-mutual",
    title: "Beacon Mutual",
    client: "Beacon Mutual Insurance",
    roles: ["Editor"],
    discipline: "social",
    description: "",
    thumbnail: "/videos/social/BEM-Desserts_01_P.mp4",
    alt: "Beacon Mutual",
    previewVideo: "/videos/social/BEM-Desserts_01_P.mp4",
    video: { provider: "file", src: "/videos/social/BEM-Desserts_01.mp4" },
  },
  {
    slug: "social-boston-mutual",
    title: "Boston Mutual",
    client: "Boston Mutual",
    roles: ["Editor"],
    discipline: "social",
    description: "",
    thumbnail: "/videos/social/BMU-Holidays_01_P.mp4",
    alt: "Boston Mutual",
    previewVideo: "/videos/social/BMU-Holidays_01_P.mp4",
    video: { provider: "file", src: "/videos/social/BMU-Holidays_01.mp4" },
  },
  {
    slug: "social-midrex",
    title: "Midrex",
    client: "Midrex",
    roles: ["Editor"],
    discipline: "social",
    description: "",
    thumbnail: "/videos/social/MRX-Maria-01_P.mp4",
    alt: "Midrex",
    previewVideo: "/videos/social/MRX-Maria-01_P.mp4",
    video: { provider: "file", src: "/videos/social/MRX-Maria-01.mp4" },
  },
  {
    slug: "social-primed",
    title: "PriMed",
    client: "PriMed",
    roles: ["Editor"],
    discipline: "social",
    description: "",
    thumbnail: "/videos/social/PRM-South_01_P.mp4",
    alt: "PriMed",
    previewVideo: "/videos/social/PRM-South_01_P.mp4",
    video: { provider: "file", src: "/videos/social/PRM-South_01.mp4" },
  },
]

/**
 * The motion graphics reel. Not part of any grid: Home's "Watch the reel" opens it in the MediaModal,
 * and About/Animation embed it directly. Thumbnail is the Vimeo oEmbed still, saved locally.
 */
export const reel: Project = {
  slug: "reel",
  title: "Will Samatis Motion Graphics 2024",
  roles: ["Motion Graphics", "Animation"],
  discipline: "animation",
  description: "2024 reel of motion graphics work, from 2D to 3D animation.",
  thumbnail: "/portfolio/thumbs/reel.jpg",
  alt: "Will Samatis motion graphics reel",
  video: { provider: "vimeo", id: "996804148" },
  vimeoUploadDate: "2024-08-09 15:16:21",
  durationSeconds: 72,
}

// ───────────────────────────── Sections ─────────────────────────────

/**
 * Grid layouts. Each maps to fixed Tailwind breakpoints in components/portfolio/grid-variants.ts.
 *  - featured : 1 → 2 cols @475 → 3 cols @685; an odd last card is centered while 2-up.
 *  - quad     : 1 → 2 @475 → 4 @768.
 *  - pair     : 1 → 2 @475.
 *  - trio     : 1 → 2 @475 → 3 @685; an odd last card is centered while 2-up.
 *  - auto     : storyboards; 1 → 2 @475 → (4 @768 if > 3 cards, else 3 @685); an odd last card is centered while 2-up.
 *  - social   : 1 → 2 @475 → 3 @685 → 4 @768.
 */
export type GridVariant = "featured" | "quad" | "pair" | "trio" | "auto" | "social"

/** Card typography/spacing presets; see components/portfolio/project-card.tsx. */
export type CardStyle = "featured" | "standard" | "compact" | "editing" | "editing-spaced" | "storyboard" | "social"

export type SectionDef = {
  /** Anchor id on the <section> (linked from the About page, e.g. /animation#motion-graphics). */
  id?: string
  /** Header badge text. Omit for a section with no header (Animation featured row). */
  title?: string
  slugs: string[]
  grid: GridVariant
  card: CardStyle
  /** For grid "auto": max width of a centered orphan card. */
  orphanMaxWidth?: 420 | 520
}

export const sections = {
  storyboards: {
    film: {
      id: "portfolio-film",
      title: "Film",
      slugs: ["red-bull-bgw-storyboards", "reebok-boxing", "subway-finding-dory", "red-bull-creation"],
      grid: "auto",
      card: "storyboard",
      orphanMaxWidth: 520,
    },
    animation: {
      id: "portfolio-animation",
      title: "Animation",
      slugs: ["necro-gore-storyboards", "beacon-mutual-storyboards", "northeastern-university", "found-money"],
      grid: "auto",
      card: "storyboard",
      orphanMaxWidth: 520,
    },
    motionGraphics: {
      id: "portfolio-motion-graphics",
      title: "Motion Graphics",
      slugs: ["cancer-research-institute", "andover-innovation", "diebold-nixdorf"],
      grid: "auto",
      card: "storyboard",
      orphanMaxWidth: 420,
    },
  },
  animation: {
    featured: {
      id: "portfolio",
      slugs: ["innovation", "womens-fit-collection", "jassby-bells"],
      grid: "featured",
      card: "featured",
    },
    motionGraphics: {
      id: "motion-graphics",
      title: "Motion Graphics Design",
      slugs: ["promoboxx", "surface-pro", "bostons-got-wings", "do-the-kind-thing"],
      grid: "quad",
      card: "compact",
    },
    shorts: {
      id: "2d-animation",
      title: "Animated Shorts",
      slugs: ["earn-it", "walker-bot", "necro-gore", "holiday-card"],
      grid: "quad",
      card: "standard",
    },
    visualEffects: {
      id: "visual-effects",
      title: "Visual Effects Production",
      slugs: ["solidworks-design", "under-armour-fit-series"],
      grid: "pair",
      card: "standard",
    },
    logo: {
      id: "logo-animation",
      title: "Logo Animation",
      slugs: ["jassby-logo", "timepayment-logo", "coverys-logo", "modo-labs-logo"],
      grid: "quad",
      card: "standard",
    },
  },
  editing: {
    political: {
      id: "political",
      title: "Political & Advocacy",
      // Interleaved so each row of three shows three different campaigns.
      slugs: [
        "political-prayer",
        "political-ai",
        "political-healthcare-access",
        "political-pants-on-fire",
        "political-dads",
        "political-yes-on-9",
      ],
      grid: "trio",
      card: "editing",
    },
    documentary: {
      id: "documentary",
      title: "Documentary",
      slugs: ["colonial-mills", "midrex-recruitment", "gwk-50th-anniversary"],
      grid: "trio",
      card: "editing",
    },
    corporate: {
      id: "corporate",
      title: "Corporate",
      slugs: ["converse-newline", "midrex-40-years"],
      grid: "pair",
      card: "editing-spaced",
    },
    advertising: {
      id: "advertising",
      title: "Advertising",
      slugs: ["new-england-council", "the-cooperative-bank"],
      grid: "pair",
      card: "editing-spaced",
    },
    social: {
      id: "social-media",
      title: "Social Media",
      slugs: ["social-beacon-mutual", "social-boston-mutual", "social-midrex", "social-primed"],
      grid: "social",
      card: "social",
    },
  },
} satisfies Record<string, Record<string, SectionDef>>

const bySlug = new Map(projects.map((p) => [p.slug, p]))

export function getProject(slug: string): Project {
  const project = bySlug.get(slug)
  if (!project) throw new Error(`Unknown project slug: ${slug}`)
  return project
}

export function getProjects(slugs: string[]): Project[] {
  return slugs.map(getProject)
}

const ROLE_PHRASE: Partial<Record<Discipline, string>> = { editing: "edited", social: "edited" }

/**
 * Descriptive alt text for a project's images, e.g. "Still from Innovation, motion graphics for
 * The Andover Companies by Will Samatis". A hand-written `alt` (anything other than the title) wins.
 */
export function projectImageAlt(p: Project): string {
  if (p.alt && p.alt !== p.title) return p.alt
  const name = p.title.replace(/ - /g, " ")
  if (p.discipline === "storyboards") {
    // "Reebok Boxing storyboard panels by …": skip "for <client>" when the title already names them.
    const forClient = p.client && !name.startsWith(p.client) ? ` for ${p.client}` : ""
    return `${name} storyboard panels${forClient} by Will Samatis`
  }
  const what = ROLE_PHRASE[p.discipline] ?? p.roles.join(" and ").toLowerCase()
  return `Still from ${name}, ${what}${p.client ? ` for ${p.client}` : ""} by Will Samatis`
}

/** `hash` is the privacy hash of an unlisted video; without it the embed refuses to play. */
export function vimeoEmbedUrl(id: string, hash?: string): string {
  const h = hash ? `h=${hash}&` : ""
  return `https://player.vimeo.com/video/${id}?${h}badge=0&autopause=0&player_id=0&app_id=58479`
}
