import React from "react";
import { Thumb } from "@/components/admin/ResourceManager";
import type {
  ResourceConfig,
  Destination,
  TourPackage,
  Testimonial,
  GalleryItem,
  WhyChooseItem,
  BlogPost,
  Banner,
  Announcement,
} from "./types";

const truncate = (s: unknown, n = 60) => {
  const str = String(s ?? "");
  return str.length > n ? `${str.slice(0, n)}…` : str;
};

const badge = (text: string, cls: string) => (
  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${cls}`}>{text}</span>
);

export const destinationsResource: ResourceConfig<Destination> = {
  key: "destinations",
  title: "Destinations",
  singular: "Destination",
  description: "Popular destinations shown on the homepage.",
  searchKeys: ["name", "tag", "description"],
  visibleFields: ["name", "price", "tag", "image", "description", "status"],
  reorderable: true,
  listToggle: { field: "isFeatured", label: "On homepage", help: "Switch on the destinations to show in the homepage destinations section. It shows the first 8 switched on, in the order below. Draft destinations stay hidden everywhere.", limit: 8 },
  columns: [
    { key: "image", label: "", render: (d) => <Thumb src={d.image} alt={d.name} /> },
    { key: "name", label: "Name", className: "font-semibold text-primary" },
    { key: "status", label: "Status", render: (d) => badge(d.status === "draft" ? "Draft" : "Active", d.status === "draft" ? "bg-slate-100 text-slate-600 border-slate-200" : "bg-emerald-50 text-emerald-600 border-emerald-200") },
    { key: "price", label: "Price" },
    { key: "tag", label: "Tag", render: (d) => (d.tag ? badge(d.tag, "bg-gold/20 text-gold-dark border-gold/30") : "—") },
    { key: "description", label: "Description", render: (d) => truncate(d.description) },
  ],
  fields: [
    { name: "name", label: "Name", type: "text", required: true, placeholder: "e.g. Kashmir" },
    { name: "price", label: "Starting Price", type: "text", placeholder: "e.g. 34500/-*" },
    { name: "tag", label: "Tag", type: "text", placeholder: "e.g. Romantic" },
    { name: "image", label: "Cover image", type: "media", fullWidth: true, placeholder: "https://…" },
    { name: "description", label: "Description", type: "textarea", fullWidth: true, required: true },
    { name: "country", label: "Market", type: "select", options: [{ value: "India", label: "India" }, { value: "International", label: "International" }] },
    { name: "region", label: "Region", type: "text", placeholder: "e.g. North India" },
    { name: "startingPoint", label: "Starting Point", type: "text", placeholder: "e.g. Srinagar Airport" },
    { name: "groupSize", label: "Group Size", type: "text", placeholder: "e.g. 2 – 16 guests" },
    { name: "tagline", label: "Short description", type: "text", fullWidth: true, placeholder: "A short line shown at the top of the itinerary" },
    { name: "overview", label: "Journey overview", type: "textarea", fullWidth: true, placeholder: "Describe the experience and route." },
    { name: "themes", label: "Themes", type: "tags", fullWidth: true, placeholder: "Himalayas, Monasteries, Tea Estates" },
    { name: "characterTitle", label: "Character section title", type: "text", fullWidth: true, placeholder: "Travel Kashmir with room to feel it." },
    { name: "planningTitle", label: "Planning card title", type: "text", placeholder: "Make the guide yours." },
    { name: "planningDescription", label: "Planning card description", type: "textarea", placeholder: "Explain how Bandhan will shape this destination into a personal trip." },
    { name: "planningPoints", label: "Planning card benefits", type: "tags", fullWidth: true, placeholder: "Private transfers, Flexible pacing, Travel designer support" },
    { name: "duration", label: "Typical Duration", type: "text", placeholder: "e.g. 6 Nights / 7 Days" },
    { name: "bestTime", label: "Best Time", type: "text", placeholder: "e.g. October – March" },
    { name: "gallery", label: "Destination gallery", type: "media", multiple: true, fullWidth: true },
    { name: "highlights", label: "Highlights", type: "tags", fullWidth: true, placeholder: "Houseboats, mountain views, local food" },
    { name: "experiences", label: "Signature experiences", type: "guideExperiences", fullWidth: true },
    { name: "route", label: "Suggested route", type: "guideRoute", fullWidth: true },
    { name: "seasons", label: "When to go", type: "guideSeasons", fullWidth: true },
    { name: "designerNotes", label: "Travel designer's notes", type: "tags", fullWidth: true, placeholder: "Keep one flexible day, Combine houseboat and hotel stays" },
    { name: "itinerary", label: "Day-by-day itinerary", type: "itinerary", fullWidth: true },
    { name: "inclusions", label: "Inclusions", type: "tags", fullWidth: true, placeholder: "Hotels, transfers, breakfast" },
    { name: "exclusions", label: "Exclusions", type: "tags", fullWidth: true, placeholder: "Flights, personal expenses" },
    { name: "faqs", label: "Frequently asked questions", type: "faqs", fullWidth: true },
    { name: "status", label: "Publishing status", type: "select", options: [{ value: "draft", label: "Draft — keep hidden" }, { value: "active", label: "Active — show publicly" }] },
    { name: "isFeatured", label: "Feature on homepage", type: "boolean", help: "Show this destination in Popular Destinations" },
  ],
  empty: { name: "", price: "", tag: "", image: "", description: "", country: "India", region: "", duration: "", bestTime: "", startingPoint: "", groupSize: "2 – 16 guests", tagline: "", overview: "", themes: [], characterTitle: "", planningTitle: "Make the guide yours.", planningDescription: "We shape a day-by-day plan around your dates, budget, hotel style and who is travelling.", planningPoints: ["Private transfers and handpicked stays", "Flexible pacing and optional experiences", "Support from first enquiry to departure"], experiences: [], route: [], seasons: [], designerNotes: [], gallery: [], highlights: [], itinerary: [], inclusions: [], exclusions: [], faqs: [], status: "draft", isFeatured: true },
};

export const packagesResource: ResourceConfig<TourPackage> = {
  key: "packages",
  title: "Packages",
  singular: "Package",
  description: "Featured tour packages and itineraries.",
  searchKeys: ["title", "category", "duration"],
  columns: [
    { key: "image", label: "", render: (p) => <Thumb src={p.image} alt={p.title} /> },
    { key: "title", label: "Title", className: "font-semibold text-primary" },
    { key: "category", label: "Category" },
    { key: "duration", label: "Duration" },
    { key: "price", label: "Price" },
    {
      key: "isPopular",
      label: "Popular",
      render: (p) => (p.isPopular ? badge("Popular", "bg-accent/10 text-accent-dark border-accent/20") : "—"),
    },
  ],
  fields: [
    { name: "title", label: "Title", type: "text", required: true, fullWidth: true },
    {
      name: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "Domestic", label: "Domestic" },
        { value: "International", label: "International" },
        { value: "North East", label: "North East" },
      ],
    },
    { name: "duration", label: "Duration", type: "text", placeholder: "e.g. 6 Nights / 7 Days" },
    { name: "price", label: "Price", type: "text", placeholder: "e.g. 38000/-*" },
    { name: "isPopular", label: "Popular", type: "boolean", help: "Show a 'Popular' badge" },
    { name: "image", label: "Cover image", type: "media", fullWidth: true, placeholder: "https://…" },
    { name: "highlights", label: "Highlights", type: "tags", fullWidth: true, placeholder: "Dal Lake, Gulmarg, …" },
  ],
  empty: { title: "", category: "Domestic", duration: "", price: "", isPopular: false, image: "", highlights: [] },
};

export const testimonialsResource: ResourceConfig<Testimonial> = {
  key: "testimonials",
  title: "Testimonials",
  singular: "Testimonial",
  description: "Customer reviews shown on the homepage.",
  searchKeys: ["name", "destination", "review"],
  columns: [
    { key: "photo", label: "", render: (t) => <Thumb src={t.photo} alt={t.name} /> },
    { key: "name", label: "Name", className: "font-semibold text-primary" },
    { key: "destination", label: "Trip" },
    { key: "rating", label: "Rating", render: (t) => "★".repeat(Math.max(0, Math.min(5, t.rating || 0))) },
    { key: "review", label: "Review", render: (t) => truncate(t.review, 50) },
  ],
  fields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "destination", label: "Trip / Destination", type: "text", placeholder: "e.g. Explored Sikkim" },
    {
      name: "rating",
      label: "Rating",
      type: "select",
      options: [5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: `${n} Star${n > 1 ? "s" : ""}` })),
    },
    { name: "photo", label: "Photo", type: "media", fullWidth: true, placeholder: "https://…" },
    { name: "review", label: "Review", type: "textarea", fullWidth: true, required: true },
  ],
  empty: { name: "", destination: "", rating: 5, photo: "", review: "" },
};

export const galleryResource: ResourceConfig<GalleryItem> = {
  key: "gallery",
  title: "Gallery",
  singular: "Image",
  description: "Photos in the travel gallery.",
  searchKeys: ["title", "location"],
  columns: [
    { key: "image", label: "", render: (g) => <Thumb src={g.image} alt={g.title} /> },
    { key: "title", label: "Title", className: "font-semibold text-primary" },
    { key: "location", label: "Location" },
  ],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "location", label: "Location", type: "text", placeholder: "e.g. Kerala" },
    { name: "image", label: "Image", type: "media", fullWidth: true, placeholder: "https://…" },
  ],
  empty: { title: "", location: "", image: "" },
};

export const blogResource: ResourceConfig<BlogPost> = {
  key: "blog",
  title: "Blog",
  singular: "Post",
  description: "Articles and travel guides shown on the public blog.",
  searchKeys: ["title", "category", "author", "excerpt"],
  columns: [
    { key: "coverImage", label: "", render: (p) => <Thumb src={p.coverImage} alt={p.title} /> },
    { key: "title", label: "Title", className: "font-semibold text-primary", render: (p) => truncate(p.title, 48) },
    { key: "category", label: "Category" },
    { key: "author", label: "Author" },
    { key: "date", label: "Date" },
    {
      key: "isPublished",
      label: "Status",
      render: (p) =>
        p.isPublished
          ? badge("Published", "bg-emerald-50 text-emerald-600 border-emerald-200")
          : badge("Draft", "bg-slate-100 text-slate-500 border-slate-200"),
    },
  ],
  fields: [
    { name: "title", label: "Title", type: "text", required: true, fullWidth: true },
    { name: "slug", label: "URL Slug", type: "text", fullWidth: true, placeholder: "best-time-to-visit-kashmir", help: "URL-friendly; leave blank to use the post id" },
    {
      name: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "Destinations", label: "Destinations" },
        { value: "Travel Tips", label: "Travel Tips" },
        { value: "Guides", label: "Guides" },
        { value: "Stories", label: "Stories" },
        { value: "News", label: "News" },
      ],
    },
    { name: "author", label: "Author", type: "text", placeholder: "e.g. Bandhan Travel Desk" },
    { name: "date", label: "Date", type: "text", placeholder: "e.g. 20 Jul 2026" },
    { name: "readTime", label: "Read Time", type: "text", placeholder: "e.g. 5 min read" },
    { name: "isPublished", label: "Published", type: "boolean", help: "Show this post on the public blog" },
    { name: "coverImage", label: "Cover Image", type: "media", fullWidth: true },
    { name: "excerpt", label: "Excerpt", type: "textarea", fullWidth: true, placeholder: "A short summary shown on cards and previews." },
    { name: "content", label: "Content", type: "blogContent", fullWidth: true, required: true },
  ],
  empty: {
    title: "",
    slug: "",
    category: "Destinations",
    author: "Bandhan Travel Desk",
    date: "",
    readTime: "",
    isPublished: true,
    coverImage: "",
    excerpt: "",
    content: "",
  },
};

export const featuresResource: ResourceConfig<WhyChooseItem> = {
  key: "features",
  title: "Features",
  singular: "Feature",
  description: "The 'Why Choose Us' highlights.",
  searchKeys: ["title", "description", "stat"],
  columns: [
    { key: "title", label: "Title", className: "font-semibold text-primary" },
    { key: "stat", label: "Stat" },
    { key: "iconName", label: "Icon" },
    { key: "description", label: "Description", render: (f) => truncate(f.description) },
  ],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "stat", label: "Stat", type: "text", placeholder: "e.g. 15+ Years" },
    {
      name: "iconName",
      label: "Icon",
      type: "select",
      options: [
        { value: "experience", label: "Experience (globe)" },
        { value: "happy", label: "Happy (people)" },
        { value: "planning", label: "Planning (map)" },
        { value: "support", label: "Support (chat)" },
      ],
    },
    { name: "description", label: "Description", type: "textarea", fullWidth: true, required: true },
  ],
  empty: { title: "", stat: "", iconName: "experience", description: "" },
};

export const bannersResource: ResourceConfig<Banner> = {
  key: "banners",
  title: "Homepage Banners",
  singular: "Banner",
  description: "Hero campaigns shown at the top of the website.",
  searchKeys: ["title", "highlightedTitle", "badge", "description"],
  columns: [
    { key: "image", label: "", render: (item) => <Thumb src={item.image} alt={item.title} /> },
    { key: "title", label: "Title", className: "font-semibold text-primary" },
    { key: "badge", label: "Badge" },
    { key: "isActive", label: "Status", render: (item) => badge(item.isActive ? "Active" : "Hidden", item.isActive ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-slate-100 text-slate-500 border-slate-200") },
  ],
  fields: [
    { name: "badge", label: "Eyebrow badge", type: "text", placeholder: "Handcrafted journeys" },
    { name: "title", label: "Headline", type: "text", required: true },
    { name: "highlightedTitle", label: "Highlighted headline", type: "text" },
    { name: "description", label: "Description", type: "textarea", fullWidth: true },
    { name: "image", label: "Background image", type: "media", required: true, fullWidth: true },
    { name: "primaryLabel", label: "Primary button label", type: "text" },
    { name: "secondaryLabel", label: "Secondary button label", type: "text" },
    { name: "isActive", label: "Active", type: "boolean", help: "Only active banners are shown publicly." },
  ],
  empty: { badge: "", title: "", highlightedTitle: "", description: "", image: "", primaryLabel: "Explore Packages", secondaryLabel: "Plan My Trip", isActive: true },
};

export const announcementsResource: ResourceConfig<Announcement> = {
  key: "announcements",
  title: "Customer Announcements",
  singular: "Announcement",
  description: "Notices displayed to signed-in customers on their account page.",
  searchKeys: ["title", "message"],
  columns: [
    { key: "title", label: "Title", className: "font-semibold text-primary" },
    { key: "message", label: "Message", render: (item) => truncate(item.message) },
    { key: "isActive", label: "Status", render: (item) => badge(item.isActive ? "Active" : "Hidden", item.isActive ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-slate-100 text-slate-500 border-slate-200") },
  ],
  fields: [
    { name: "title", label: "Title", type: "text", required: true },
    { name: "message", label: "Message", type: "textarea", fullWidth: true, required: true },
    { name: "link", label: "Optional link", type: "text", fullWidth: true, placeholder: "/packages" },
    { name: "startsAt", label: "Starts at", type: "text", placeholder: "2026-08-20" },
    { name: "endsAt", label: "Ends at", type: "text", placeholder: "2026-09-20" },
    { name: "isActive", label: "Active", type: "boolean" },
  ],
  empty: { title: "", message: "", link: "", startsAt: "", endsAt: "", isActive: true },
};
