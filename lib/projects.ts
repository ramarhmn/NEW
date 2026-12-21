export const projectDetails = {
  "eon-studio": {
    services: "Branding / Website",
    overview:
      "Eon Studio needed a bold online presence that matched their forward-thinking vibe in digital innovation. We crafted a clean, high-contrast brand identity with sharp typography, metallic accents, and subtle animations, then built a fast-loading custom website featuring immersive case studies, service breakdowns, and seamless contact flows. The result is a polished digital hub that feels timeless yet cutting-edge—drawing clients in with effortless style and substance.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
  "cinder-ash": {
    services: "Branding / Website",
    overview:
      "For Cinder & Ash, we designed a mysterious brand identity and a sleek, atmospheric website. Deep colors, custom fonts, and smooth interactions make every page feel like stepping into a forbidden story. Bold, fast, and unforgettable.",
    website: "https://www.pixybits.com/",
    galleryCount: 5,
  },
  "studio-verra": {
    services: "Web Design / Web Development",
    overview:
      "Verra Studio wanted a digital presence that fused neuromarketing insights with irresistible storytelling. We created a sharp, intelligent brand identity with bold contrasts, clean typography, and subtle behavioral cues, then built a fast, high-impact website featuring campaign showcases, ad management tools, and a sleek client portal. The result is a site that doesn’t just look smart—it thinks like one, turning visitors into believers from the first scroll.",
    website: "https://www.pixybits.com/",
    galleryCount: 8,
  },
  "atlas-bloom": {
    services: "Creative Direction / Branding",
    overview:
      "Atlas Bloom wanted a site that captured their blend of acoustic intimacy and electric energy. We designed a moody-yet-inviting brand identity with deep blues, metallic accents, and handwritten typography, then built a sleek, fast-loading website featuring album embeds, tour dates, merch shop, and immersive listening experiences. The result is a digital stage that feels personal, raw, and ready to hook fans from the first note.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
  "form-theory": {
    services: "Web Design / Web Development",
    overview:
      "Marketing Studio needed a digital home that screamed strategy, creativity, and results. We built a sleek, confident brand identity with bold typography, dynamic color shifts, and clean minimalism, then developed a fast, conversion-focused website featuring service breakdowns, case study carousels, client testimonials, and seamless lead capture. The result is a polished online presence that positions them as the go-to partner for brands ready to level up—sharp, strategic, and oddly magnetic.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
  "kindred-haus": {
    services: "Branding / Website",
    overview:
      "Kindred Haus wanted a serene online home that mirrored their passion for well-crafted, story-rich kitchenware from around the world. We created a clean, minimalist brand identity with soft neutrals, elegant typography, and subtle playful accents, then built a smooth Shopify site with curated collections, product storytelling, and easy navigation. Free shipping thresholds and a gentle vibe encourage visitors to slow down and savor the little joys—perfectly inviting and oddly delightful.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
  "noir-supply-co": {
    services: "Web Design / Web Development",
    overview:
      "Noir Supply Co wanted an online presence as sleek and understated as their curated collection of essentials. We crafted a refined brand identity with deep blacks, subtle metallics, crisp typography, and generous white space, then built a fast, elegant Shopify site featuring product storytelling, size guides, and smooth checkout. The result is a quiet, confident digital space that lets the products speak—sophisticated, moody, and oddly magnetic.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
  "velvet-orbit": {
    services: "Branding / Website",
    overview:
      "Velvet Orbit sought a digital universe as plush and captivating as their velvet-textured, celestial-inspired collections. We designed a dreamy brand identity with rich jewel tones, metallic accents, fluid typography, and starry micro-animations, then built a sleek, immersive Shopify site featuring product storytelling, seamless shop navigation, and atmospheric collection pages. The result is an online orbit that feels luxurious, mysterious, and oddly enchanting—drawing visitors into a velvet-soft cosmos they never want to leave.",
    website: "https://www.pixybits.com/",
    galleryCount: 6,
  },
} as const;

export type ProjectSlug = keyof typeof projectDetails;

export function projectSlug(href: string) {
  return href.replace("/projects/", "");
}

export function getProject(slug: string) {
  if (!(slug in projectDetails)) return null;
  return projectDetails[slug as ProjectSlug];
}
