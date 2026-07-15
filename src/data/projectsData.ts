import havilahImg from "../assets/havilah-food-store.jpg";
import bobbyImg from "../assets/bobby-techhub.jpg";
import hopeImg from "../assets/hope-you-know.jpg";
import zionImg from "../assets/zion.jpg";
import energyImg from "../assets/fresh-energy.jpg";
import defenseImg from "../assets/IT-Defense.jpg";

export interface Project {
  id: number;
  slug: string;
  title: string;
  client: string;
  category: string;
  tags: string[];
  img: string;
  color: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  duration: string;
  year: string;
  tools: string[];
}

export const projectCategories = [
  "All",
  "Branding",
  "Social Media",
  "Flyer & Poster Design",
  "Print",
  "Logo",
];

export const projects: Project[] = [
  {
    id: 1,
    slug: "havilah-food-store",
    title: "Havilah Food Store",
    client: "Havilah Food Store",
    category: "Flyer & Poster Design",
    tags: ["Identity", "Packaging", "Food Brand"],
    img: havilahImg,
    color: "#8B5CF6",
    shortDescription:
      "A food delivery brand focused on comfort, accessibility, and affordability.",
    overview:
      "Havilah Food Store needed a warm and approachable visual direction that could communicate freshness, affordability, and convenient food delivery across digital and print channels.",
    challenge:
      "The brand needed to stand out in a crowded food market while keeping its messaging simple enough for quick social media consumption.",
    solution:
      "We developed a bold promotional system with strong typography, appetizing imagery, clear pricing communication, and consistent visual elements that could be reused across campaigns.",
    results: [
      "Stronger visual consistency across promotional materials",
      "Improved readability of offers and delivery information",
      "A reusable design direction for future campaigns",
    ],
    duration: "2 weeks",
    year: "2026",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    id: 2,
    slug: "bobby-tech-hub",
    title: "Bobby Tech Hub",
    client: "Bobby Tech Hub",
    category: "Social Media",
    tags: ["Technology", "Campaign", "Social Media"],
    img: bobbyImg,
    color: "#3B82F6",
    shortDescription:
      "A clean digital campaign designed to improve visibility and engagement.",
    overview:
      "Bobby Tech Hub required a modern social media design system that could communicate technology services in a clear, confident, and professional manner.",
    challenge:
      "The existing communication lacked visual consistency and did not clearly separate different service offerings.",
    solution:
      "We created a modular campaign style using structured layouts, technology-focused visuals, consistent colors, and clear content hierarchy.",
    results: [
      "More consistent social media communication",
      "Clearer presentation of technology services",
      "A scalable template system for future campaigns",
    ],
    duration: "10 days",
    year: "2026",
    tools: ["Adobe Photoshop", "Canva"],
  },
  {
    id: 3,
    slug: "harvest-organics-identity",
    title: "Harvest Organics Identity",
    client: "Harvest Organics",
    category: "Branding",
    tags: ["Branding", "Brand Mark", "Identity"],
    img: hopeImg,
    color: "#10B981",
    shortDescription:
      "A minimalist identity capturing natural authenticity for a creative brand.",
    overview:
      "Harvest Organics needed a visual identity that felt natural, trustworthy, contemporary, and flexible across packaging and social platforms.",
    challenge:
      "The brand needed to communicate organic quality without appearing generic or overly traditional.",
    solution:
      "We created a minimal identity system built around clean typography, organic shapes, natural tones, and a flexible brand mark.",
    results: [
      "A recognizable and flexible visual identity",
      "Improved consistency across brand touchpoints",
      "A professional foundation for future packaging",
    ],
    duration: "3 weeks",
    year: "2026",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
  },
  {
    id: 4,
    slug: "world-of-light-printing-services",
    title: "World of Light Printing Services",
    client: "World of Light",
    category: "Print",
    tags: ["Poster", "Event", "Print"],
    img: defenseImg,
    color: "#EC4899",
    shortDescription:
      "A bold print design system created for promotional and event communication.",
    overview:
      "World of Light required a striking print campaign that could present important event information while maintaining a polished visual style.",
    challenge:
      "The design needed to contain substantial information without becoming crowded or difficult to understand.",
    solution:
      "We used strong content hierarchy, clear typography, intentional spacing, and bold image treatments to create a balanced promotional design.",
    results: [
      "Improved visibility of key event information",
      "A cleaner and more professional presentation",
      "Design assets suitable for print and digital use",
    ],
    duration: "1 week",
    year: "2026",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    id: 5,
    slug: "nexus-capital-social-suite",
    title: "Nexus Capital Social Suite",
    client: "Nexus Capital",
    category: "Social Media",
    tags: ["Instagram", "LinkedIn", "Templates"],
    img: energyImg,
    color: "#D4AF37",
    shortDescription:
      "A reusable social content and visual template system for a growing business.",
    overview:
      "Nexus Capital needed a professional and adaptable social media system for sharing business updates, educational content, and promotional announcements.",
    challenge:
      "The team needed to produce content regularly without losing brand consistency.",
    solution:
      "We designed a library of reusable templates with consistent typography, layouts, content zones, and brand accents.",
    results: [
      "Faster production of social media content",
      "Better consistency across platforms",
      "A stronger and more professional online presence",
    ],
    duration: "2 weeks",
    year: "2026",
    tools: ["Adobe Photoshop", "Figma"],
  },
  {
    id: 6,
    slug: "elevation-word-worship-festival",
    title: "Elevation Word and Worship Festival",
    client: "Elevation Group",
    category: "Branding",
    tags: ["Identity", "Collateral", "Event"],
    img: zionImg,
    color: "#6D28D9",
    shortDescription:
      "A commanding visual identity created for a faith-based worship gathering.",
    overview:
      "The festival required a memorable visual system capable of creating excitement while communicating the spiritual nature of the event.",
    challenge:
      "The identity needed to feel powerful and contemporary while remaining suitable for a wide faith-based audience.",
    solution:
      "We developed a dramatic visual direction using expressive typography, layered lighting effects, and a cohesive event identity system.",
    results: [
      "A stronger visual presence for the festival",
      "Consistent assets across digital and print promotion",
      "A memorable identity suitable for future editions",
    ],
    duration: "2 weeks",
    year: "2026",
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
  },
];
