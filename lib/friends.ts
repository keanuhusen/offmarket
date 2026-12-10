// ─────────────────────────────────────────────────────────────
// Every friend lives here. To add a friend: copy a block, change
// the slug, drop photos in /public/friends/<slug>/, and set an
// AGENT_PASSWORD_<SLUG> env var in Vercel (see README).
// Everything marked TODO is placeholder copy — swap in the real stuff.
// ─────────────────────────────────────────────────────────────

export type Social = { label: string; handle: string; url: string };

export type Friend = {
  slug: string;              // URL: yourdomain.com/<slug>
  name: string;
  pronoun: "he" | "she";
  lookingFor: string;        // shown on the form ("Looking for: a gentleman")
  mls: string;               // fake listing number, purely for the bit
  tagline: string;
  age: number;
  location: string;
  height: string;
  photos: { src: string; alt: string }[];
  stats: { label: string; value: string }[];
  description: string[];     // paragraphs
  features: string[];        // pros
  disclosures: string[];     // cons
  dealbreakers: string[];
  idealDate: string;
  socials: Social[];
  accent: string;            // main listing color (dark text sits on it)
  accent2: string;           // second color for shapes and highlights
};

export const friends: Friend[] = [
  {
    slug: "carson",
    name: "Carson",
    pronoun: "he",
    lookingFor: "a lady with a sense of humor",
    mls: "WR-0001",
    tagline: "Move-in ready. Original hardwood. Recently renovated sense of humor.",
    age: 0, // TODO
    location: "Birmingham, AL", // TODO
    height: "6'0\"", // TODO
    accent: "#ff6a2b",
    accent2: "#2f4bff",
    photos: [
      { src: "/friends/carson/1.svg", alt: "Carson, main photo" },
      { src: "/friends/carson/2.svg", alt: "Carson outdoors" },
      { src: "/friends/carson/3.svg", alt: "Carson with friends" },
      { src: "/friends/carson/4.svg", alt: "Carson doing his hobby" },
    ],
    stats: [
      { label: "Love language", value: "Quality time" }, // TODO
      { label: "Coffee order", value: "TODO" },
      { label: "Golf handicap", value: "Classified" },
      { label: "Dog or cat", value: "Dog" },
    ],
    description: [
      "TODO: A short, warm pitch for Carson written by his friends. What he's like on a Tuesday night, what makes people like him, and why you'd want to bring him to a wedding.",
      "Curb appeal is strong, but the real value is inside: loyal, funny, and will absolutely help you move apartments.",
    ],
    features: [
      "TODO: Calls his mom",
      "TODO: Can cook at least 3 meals that aren't cereal",
      "TODO: Remembers your coworkers' names",
      "TODO: Great at parallel parking",
    ],
    disclosures: [
      "TODO: Will talk about fantasy football",
      "TODO: Owns more hats than you'd expect",
      "TODO: Says \"one more episode\" and means four",
    ],
    dealbreakers: ["Doesn't like dogs", "Rude to servers"],
    idealDate: "TODO: Tacos, a walk, and a competitive round of mini golf.",
    socials: [
      { label: "Instagram", handle: "@TODO", url: "https://instagram.com/" },
    ],
  },
  {
    slug: "annie-1", // TODO: rename once we know how to tell the Annies apart (e.g. "annie-b")
    name: "Annie",
    pronoun: "she",
    lookingFor: "a gentleman who can keep up",
    mls: "WR-0002",
    tagline: "Rare find. Natural light. Will not stay on the market long.",
    age: 0, // TODO
    location: "Birmingham, AL", // TODO
    height: "5'6\"", // TODO
    accent: "#ff4f9a",
    accent2: "#ffd23f",
    photos: [
      { src: "/friends/annie-1/1.svg", alt: "Annie, main photo" },
      { src: "/friends/annie-1/2.svg", alt: "Annie traveling" },
      { src: "/friends/annie-1/3.svg", alt: "Annie with friends" },
      { src: "/friends/annie-1/4.svg", alt: "Annie doing her hobby" },
    ],
    stats: [
      { label: "Love language", value: "Words of affirmation" }, // TODO
      { label: "Coffee order", value: "TODO" },
      { label: "Karaoke song", value: "TODO" },
      { label: "Morning or night", value: "Morning" },
    ],
    description: [
      "TODO: A short pitch for Annie written by her friends — the stuff she'd never say about herself.",
      "Thoughtfully designed, impeccably maintained, and the kind of person who brings snacks for everyone.",
    ],
    features: [
      "TODO: Gives the best advice in the group chat",
      "TODO: Plans trips with spreadsheets",
      "TODO: Laughs at your jokes (the good ones)",
    ],
    disclosures: [
      "TODO: Will steal your fries",
      "TODO: Has 47 tabs open at all times",
      "TODO: Competitive at board games. Very.",
    ],
    dealbreakers: ["No ambition", "Bad tipper"],
    idealDate: "TODO: Farmers market, a long lunch, and a bookstore.",
    socials: [
      { label: "Instagram", handle: "@TODO", url: "https://instagram.com/" },
    ],
  },
  {
    slug: "annie-2", // TODO: rename once we know how to tell the Annies apart
    name: "Annie",
    pronoun: "she",
    lookingFor: "a gentleman with a plan",
    mls: "WR-0003",
    tagline: "Stunning views. Open concept. Bring your best offer.",
    age: 0, // TODO
    location: "Birmingham, AL", // TODO
    height: "5'5\"", // TODO
    accent: "#c4f135",
    accent2: "#0f8a74",
    photos: [
      { src: "/friends/annie-2/1.svg", alt: "Annie, main photo" },
      { src: "/friends/annie-2/2.svg", alt: "Annie outdoors" },
      { src: "/friends/annie-2/3.svg", alt: "Annie with friends" },
      { src: "/friends/annie-2/4.svg", alt: "Annie doing her hobby" },
    ],
    stats: [
      { label: "Love language", value: "Acts of service" }, // TODO
      { label: "Coffee order", value: "TODO" },
      { label: "Comfort movie", value: "TODO" },
      { label: "Beach or mountains", value: "Mountains" },
    ],
    description: [
      "TODO: A short pitch for this Annie, from the people who know her best.",
      "Solid foundation, great energy, and genuinely the most fun person at any table.",
    ],
    features: [
      "TODO: Will hype you up before a big day",
      "TODO: Knows every lyric",
      "TODO: Makes friends with everyone's grandma",
    ],
    disclosures: [
      "TODO: Always 7 minutes late",
      "TODO: Cold. Always cold. Bring a jacket for her.",
      "TODO: Will make you watch her favorite show from the beginning",
    ],
    dealbreakers: ["Doesn't text back", "Hates music"],
    idealDate: "TODO: Sunset hike, then pizza.",
    socials: [
      { label: "Instagram", handle: "@TODO", url: "https://instagram.com/" },
    ],
  },
  {
    slug: "kelsey",
    name: "Kelsey",
    pronoun: "she", // TODO: confirm
    lookingFor: "TODO: who she's hoping to meet",
    mls: "WR-0004",
    tagline: "Charming throughout. Rare opportunity. Schedule your showing today.",
    age: 0, // TODO
    location: "Birmingham, AL", // TODO
    height: "TODO",
    accent: "#a98bff",
    accent2: "#ff6a2b",
    photos: [
      { src: "/friends/kelsey/1.svg", alt: "Kelsey, main photo" },
      { src: "/friends/kelsey/2.svg", alt: "Kelsey outdoors" },
      { src: "/friends/kelsey/3.svg", alt: "Kelsey with friends" },
      { src: "/friends/kelsey/4.svg", alt: "Kelsey doing her hobby" },
    ],
    stats: [
      { label: "Love language", value: "TODO" },
      { label: "Coffee order", value: "TODO" },
      { label: "Go-to karaoke song", value: "TODO" },
      { label: "Dog or cat", value: "TODO" },
    ],
    description: [
      "TODO: A short pitch for Kelsey, written by the friends who know her best.",
      "TODO: A second line on what makes her great to be around.",
    ],
    features: ["TODO: Pro #1", "TODO: Pro #2", "TODO: Pro #3"],
    disclosures: ["TODO: Funny con #1", "TODO: Funny con #2", "TODO: Funny con #3"],
    dealbreakers: ["TODO", "TODO"],
    idealDate: "TODO: Her ideal first date.",
    socials: [
      { label: "Instagram", handle: "@TODO", url: "https://instagram.com/" },
    ],
  },
];

export const getFriend = (slug: string) => friends.find((f) => f.slug === slug);
