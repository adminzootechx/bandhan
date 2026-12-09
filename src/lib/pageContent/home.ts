export const homeDefaults = {
  departures: {
    badge: "Travel together",
    title: "Upcoming group departures",
    description: "Fixed-date group tours with live seat counts. Pick a departure and book your seats.",
    linkLabel: "View all departures",
  },
  destinations: {
    badge: "Where to go",
    title: "Destinations travellers return to",
    description: "A short list of places we know well, with routes designed around the best of each region.",
    linkLabel: "Explore all destinations",
  },
  packages: {
    badge: "Curated trips",
    title: "A few good places to start",
    description: "Choose a destination and shape the dates, stays, and pace around you. For a shared journey, explore our Group Tours below.",
    linkLabel: "Browse all packages",
  },
  whyChooseUs: {
    badge: "Why Bandhan",
    title: "Good planning should feel invisible",
    description: "We take care of the decisions that make a trip work: sensible routes, reliable stays, clear pricing, and help when you need it.",
    stats: [
      { value: "15+", label: "years planning travel" },
      { value: "120+", label: "destinations covered" },
    ],
  },
  groupTours: {
    badge: "Travel together",
    title: "Group Tours",
    description: "Explore group tours, customizable holidays, seasonal journeys, and special departures. Choose a journey style below.",
    noteTitle: "Expert-led group tours",
    noteCopy: "Everything planned, just show up",
  },
  gallery: {
    badge: "From the road",
    title: "A glimpse of the journey",
    description: "Real places, small moments, and the views that stay with you after the trip ends.",
  },
  cta: {
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=90&w=3200",
    eyebrow: "Tailor-made trips",
    title: "Have a trip in mind? Let's make it practical.",
    copy: "Tell us the destination, dates, and pace you prefer. We'll return with a clear route and honest pricing.",
    buttonLabel: "Start planning",
  },
};

export type HomeContent = typeof homeDefaults;
