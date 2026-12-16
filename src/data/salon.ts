export type ServiceTrack = "salon" | "makeup";

export interface TrackPillar {
  id: ServiceTrack;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
  image: string;
  href: string;
}

export interface ServiceItem {
  name: string;
  description: string;
  duration?: string;
  tag?: string;
  group?: string;
}

export interface ServiceCategory {
  id: string;
  track: ServiceTrack;
  label: string;
  subtitle: string;
  image: string;
  services: ServiceItem[];
}

export interface SignatureRitual {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type PortfolioCategory =
  | "traditional-bridal"
  | "christian-bridal"
  | "party-makeup"
  | "baby-shower";

export interface PortfolioLook {
  src: string;
  alt: string;
  category: PortfolioCategory;
  categoryLabel: string;
  orientation: "portrait" | "landscape";
  bookingService: string;
  featured?: boolean;
}

export const SALON_INFO = {
  name: "D's Aqua Beauty Salon For Women",
  shortName: "D's Aqua Salon",
  tagline: "Hair • Beauty • Makeup",
  address:
    "1st Floor, Idhaya Complex, 14, Hennur Bagalur Main Rd, Geddalahalli, Rammana Layout, Kothanur, Bengaluru, Karnataka 560077",
  shortAddress: "Idhaya Complex, Hennur Bagalur Main Rd, Bengaluru",
  hours: "Open Mon–Sun, 10:00 AM–8:00 PM",
  phoneDisplay: "+91 99000 85584",
  phoneHref: "tel:+919900085584",
  whatsappNumber: "919900085584",
  instagramHandle: "@d_aqua.salon",
  instagramUrl: "https://www.instagram.com/d_aqua.salon/",
  makeupInstagramHandle: "@divyamakeovers_",
  makeupInstagramUrl: "https://www.instagram.com/divyamakeovers_",
  mapsUrl: "https://share.google/TI0sgoLPAaS8lnG7N",
} as const;

export const TRACK_PILLARS: TrackPillar[] = [
  {
    id: "salon",
    index: "01",
    eyebrow: "Hair · Skin · Nails",
    title: "Salon Services",
    subtitle: "Hair smoothing, Keratin repair, precision cuts, facials & nail care.",
    highlights: ["Hair Couture & Colour", "Smoothing & Keratin", "Skin & Nails"],
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM (2).jpeg",
    href: "/services?track=salon",
  },
  {
    id: "makeup",
    index: "02",
    eyebrow: "Bridal · Occasion",
    title: "Makeup Services",
    subtitle: "HD & airbrush bridal artistry, engagement glam & saree draping.",
    highlights: ["Signature Bridal", "Engagement Glam", "Saree Draping"],
    image: "/images/portfolio/bridal-traditional-01.webp",
    href: "/services?track=makeup",
  },
];

export const SIGNATURE_RITUALS: SignatureRitual[] = [
  {
    id: "keratin-repair",
    eyebrow: "Signature Treatment 01",
    title: "Keratin Molecular Repair",
    subtitle: "Deep-conditioning molecular repair for silken, frizz-free movement",
    description:
      "An intensive, formaldehyde-free conditioning infusion designed to fill damaged hair fibres with collagen, amino acids, and nourishing lipids—restoring bounce, softness, and effortless manageability without flattening natural volume.",
    benefits: [
      "Tames frizz and humidity-induced flyaways",
      "Repairs colour-treated, dry, or heat-stressed strands",
      "Delivers luminous shine and natural movement",
    ],
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM.jpeg",
  },
  {
    id: "amino-smoothing",
    eyebrow: "Signature Treatment 02",
    title: "Organic Amino Smoothing",
    subtitle: "Next-generation organic amino smoothing with mirror-like gloss",
    description:
      "A gentle, aldehyde-free smoothing treatment powered by organic amino acids and botanical extracts. This smoothing ritual aligns the hair cuticle from within, leaving unruly or wavy hair sleek, supple, and radiant for months.",
    benefits: [
      "100% gentle formula—no harsh fumes or heavy stiffness",
      "Long-lasting sleekness with healthy, natural ends",
      "Cuts daily blow-dry and styling time in half",
    ],
    image: "/images/WhatsApp Image 2026-12-16 at 9.23.45 PM.jpeg",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "haircuts-hairwash",
    track: "salon",
    label: "Haircuts & Hairwash",
    subtitle: "Precision cuts, kids' trims, split-end care, and nourishing hairwashes",
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.24 PM.jpeg",
    services: [
      {
        name: "Basic Trim",
        group: "Haircuts",
        description: "Neat length maintenance trim to keep ends even and healthy.",
      },
      {
        name: "Basic Haircut (Straight | U Cut | V Cut)",
        description: "Classic straight, U-shaped, or V-shaped haircut tailored to your hair length.",
        tag: "Popular",
      },
      {
        name: "Advance Haircut Trim (up to 1 inch)",
        description: "Structured shaping trim up to 1 inch to refresh layers and silhouette.",
      },
      {
        name: "Advance Haircut + Blowdry",
        description: "Customized layered or textured haircut finished with a smooth salon blow-dry.",
      },
      {
        name: "Advance Haircut + Hairwash + Blowdry",
        description: "Complete cut experience with cleansing wash, conditioning, and styled blow-dry.",
        tag: "Signature",
      },
      {
        name: "Front Layer",
        description: "Face-framing front layers to soften features and add movement.",
      },
      {
        name: "Front Fringe",
        description: "Precision bangs or fringe shaping tailored to your face structure.",
      },
      {
        name: "Split Removal",
        description: "Targeted split-end dusting along the lengths without sacrificing overall length.",
      },
      {
        name: "Baby Haircut (Below 8 Years — Short Haircut)",
        group: "Baby Haircuts",
        description: "Gentle, comfortable short haircut for children under 8 years.",
      },
      {
        name: "Baby Re-styling Haircut",
        description: "Fresh style cut and shaping for kids.",
      },
      {
        name: "Hair Wash + Conditioning + Dry",
        group: "Hairwash",
        description: "Refreshing scalp cleanse, deep conditioning, and natural dry.",
      },
      {
        name: "Henna Hairwash",
        description: "Gentle herbal rinse to cleanse henna application thoroughly.",
      },
      {
        name: "Prewash Before Colour",
        description: "Clarifying pre-colour wash to prepare hair for even colour uptake.",
      },
    ],
  },
  {
    id: "hairstyling",
    track: "salon",
    label: "Hairstyling",
    subtitle: "Blow-dries, curls, ironing, and sleek or voluminous occasion finishes",
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.24 PM (1).jpeg",
    services: [
      {
        name: "Blow Dry Straight",
        description: "Smooth, bouncy salon blowout tailored by hair length.",
      },
      {
        name: "Curl Setting",
        description: "Soft waves or defined curls set for long-lasting volume and hold.",
      },
      {
        name: "Ironing",
        description: "Sleek, pin-straight thermal styling with heat protection.",
      },
      {
        name: "Tong Curling",
        description: "Structured tong curls for events, parties, and festive occasions.",
      },
    ],
  },
  {
    id: "hair-treatments",
    track: "salon",
    label: "Hair Treatments & Smoothing",
    subtitle: "Restorative head massages, hydra spa therapy, smoothening, and perming",
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.22 PM (1).jpeg",
    services: [
      {
        name: "Head Oil Massage with Steam",
        description: "Relaxing warm oil scalp massage followed by steam infusion for nourishment.",
      },
      {
        name: "Head Oil Massage with Steam + Hairwash",
        description: "Nourishing oil massage and steam therapy finished with a refreshing hairwash.",
        tag: "Popular",
      },
      {
        name: "Hair Spa — Hydra Therapy",
        description: "Intensive hydration hair spa to restore softness, shine, and manageability.",
      },
      {
        name: "Hair Smoothening",
        description: "Long-lasting frizz control and sleek, straight texture across hair lengths.",
        tag: "Signature",
      },
      {
        name: "Perming",
        description: "Custom curl or wave perming for lasting texture and natural-looking bounce.",
      },
    ],
  },
  {
    id: "hair-colour-henna",
    track: "salon",
    label: "Hair Colour & Henna",
    subtitle: "Salon Matrix & L'Oréal ammonia-free colour, highlights, and henna",
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.22 PM.jpeg",
    services: [
      {
        name: "Matrix — Root Touchup + Hairwash + Conditioning + Dry",
        group: "Salon Colour & Highlights",
        description: "Seamless root coverage using Matrix colour, completed with wash and dry.",
      },
      {
        name: "L'Oréal (Ammonia Free) — Root Touchup + Hairwash + Conditioning + Dry",
        description: "Gentle ammonia-free L'Oréal root touch-up with wash, conditioning, and dry.",
        tag: "Popular",
      },
      {
        name: "Matrix — Global Colour + Root Touchup + Hairwash + Conditioning + Dry",
        description: "Full-length Matrix colour and root touch-up with wash, conditioning, and dry.",
      },
      {
        name: "L'Oréal (Ammonia Free) — Global Colour + Root Touchup + Hairwash + Conditioning + Dry",
        description: "Full-length ammonia-free L'Oréal colour and root touch-up with wash and dry.",
        tag: "Signature",
      },
      {
        name: "Salon Henna Global",
        description: "Full-length natural salon henna application for rich tone and conditioning.",
      },
      {
        name: "Highlights — Pre-lightening",
        description: "Precision per-streak pre-lightening for dimensional ribbons.",
      },
      {
        name: "Highlights — Pre-lightening with Colour",
        description: "Pre-lightening followed by custom tonal colour per streak.",
      },
      {
        name: "Non-Salon Colour — Root Touchup",
        group: "Non-Salon Colour & Henna",
        description: "Application service for client-provided root colour.",
      },
      {
        name: "Non-Salon Colour — Root Touchup with Hairwash + Conditioner + Dry",
        description: "Client-provided root colour application with wash, conditioning, and dry.",
      },
      {
        name: "Non-Salon Colour — Global Colour with Hairwash + Conditioner + Dry",
        description: "Client-provided global colour application with wash, conditioning, and dry.",
      },
      {
        name: "Non-Salon Henna — Root Touchup",
        description: "Application service for client-provided henna on roots.",
      },
      {
        name: "Non-Salon Henna — Global Application",
        description: "Full-length application service for client-provided henna.",
      },
    ],
  },
  {
    id: "facials-skin",
    track: "salon",
    label: "Facials & Skin Care",
    subtitle: "Basic cleanups, herbal facials, and advance galvanic facials with eye rejuvenation",
    image: "/images/WhatsApp Image 2026-12-16 at 9.23.09 PM.jpeg",
    services: [
      {
        name: "Dark Circle — Undereye Treatment",
        group: "Facial — Basic",
        description: "Targeted soothing therapy to brighten and refresh tired under-eyes.",
        duration: "30 mins",
      },
      {
        name: "Glow Cleanup",
        description: "Essential deep pore cleansing and hydration for a fresh, clear complexion.",
        duration: "30 mins",
      },
      {
        name: "Face Massage",
        description: "Relaxing lymphatic and pressure-point facial massage to boost circulation.",
        duration: "30 mins",
      },
      {
        name: "Herbal Facial",
        description: "Gentle botanical facial to calm, balance, and nourish skin.",
        duration: "45 mins",
      },
      {
        name: "Insta Glow Facial",
        description: "Quick radiance-boosting facial ideal before outings and events.",
        duration: "45 mins",
      },
      {
        name: "Bio Organic Facial",
        description: "Organic skin-reviving ritual for soft, hydrated, glowing skin.",
        duration: "45 mins",
      },
      {
        name: "Protein Facial + Eye Rejuvenation (Galvanic)",
        group: "Advance Facial with Galvanic",
        description: "For dehydrated or dull skin. Includes facial & back massage with hot towel.",
        duration: "1 hr",
      },
      {
        name: "Korean Glass Skin Facial + Eye Rejuvenation (Galvanic)",
        description: "For all skin types. Includes facial with lower neck, back, hand, and half legs massage with hot towel.",
        duration: "1 hr 15 mins",
        tag: "Bestseller",
      },
      {
        name: "Aroma Fruit Facial + Eye Rejuvenation (Galvanic)",
        description: "For all skin types. Includes facial with lower neck, back, hand, and half legs massage with hot towel.",
        duration: "1 hr 30 mins",
      },
      {
        name: "Shahnaz Gold Radiance Facial + Eye Rejuvenation (Galvanic)",
        description: "For all skin types. Includes facial with lower neck, back, hand, and half legs massage with hot towel.",
        duration: "1 hr 30 mins",
        tag: "Signature",
      },
      {
        name: "Diamond Whitening Facial + Eye Rejuvenation (Galvanic)",
        description: "For all skin types. Includes facial with lower neck, back, hand, and half legs massage with hot towel.",
        duration: "1 hr 30 mins",
      },
      {
        name: "Skin Miracle Facial + Eye Rejuvenation (Galvanic)",
        description: "For all skin types. Includes facial with lower neck, back, hand, and half legs massage with hot towel.",
        duration: "1 hr 30 mins",
      },
    ],
  },
  {
    id: "bleach-dtan",
    track: "salon",
    label: "Bleach (Gold) & D-Tan",
    subtitle: "Gentle Gold Bleach and brightening D-Tan treatments for face and body",
    image: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM (1).jpeg",
    services: [
      {
        name: "Face & Neck — Bleach / D-Tan",
        description: "Even-toning Gold Bleach or brightening D-Tan for face and neck.",
      },
      {
        name: "Face + Neck + Front Blouseline — Bleach / D-Tan",
        description: "Complete upper-body glow coverage for ethnic and bridal wear.",
      },
      {
        name: "Half Back — Bleach / D-Tan",
        description: "Targeted brightening care for upper or lower back.",
      },
      {
        name: "Full Back — Bleach / D-Tan",
        description: "Full back Gold Bleach or D-Tan for smooth, even-toned skin.",
      },
      {
        name: "Full Arms — Bleach / D-Tan",
        description: "Tan removal and brightening treatment for full arms.",
      },
      {
        name: "Full Legs — Bleach / D-Tan",
        description: "Full-leg Gold Bleach or D-Tan for radiant, uniform tone.",
      },
      {
        name: "Feet — Bleach / D-Tan",
        description: "Focused brightening and tan removal for feet.",
      },
      {
        name: "Dark Underarms Treatment — Bleach / D-Tan",
        description: "Gentle underarm brightening with Gold Bleach or D-Tan care.",
      },
    ],
  },
  {
    id: "body-spa-polishing",
    track: "salon",
    label: "Body Spa & Polishing",
    subtitle: "De-stress massages with hot towel, reflexology, and full-body polishing",
    image: "/images/WhatsApp Image 2026-12-16 at 9.31.08 PM.jpeg",
    services: [
      {
        name: "De-stress Neck to Back Massage with Hot Towel (20 mins)",
        group: "Body Spa Treatments",
        description: "Focused tension-relief massage from neck to back with warm towel finish.",
        duration: "20 mins",
      },
      {
        name: "De-stress Neck to Back Massage with Hot Towel (30 mins)",
        description: "Extended neck-to-back relaxation massage with soothing hot towel therapy.",
        duration: "30 mins",
      },
      {
        name: "Body Massage with Hot Towel (1 hr)",
        description: "Full-body restorative massage with hot towel compress.",
        duration: "1 hr",
      },
      {
        name: "Body Massage with Hot Towel (1 hr 15 mins)",
        description: "Extended full-body relaxation massage with hot towel finish.",
        duration: "1 hr 15 mins",
        tag: "Popular",
      },
      {
        name: "Hand Reflexology with Hot Towel",
        description: "Calming pressure-point hand massage finished with a warm towel.",
        duration: "30 mins",
      },
      {
        name: "Half Leg Reflexology with Hot Towel",
        description: "Reviving lower-leg and foot reflexology with hot towel wrap.",
        duration: "30 mins",
      },
      {
        name: "Full Leg Reflexology with Hot Towel",
        description: "Deeply relaxing full-leg reflexology with warm towel therapy.",
        duration: "30 mins",
      },
      {
        name: "Body Polishing — Full Arms",
        group: "Body Polishing",
        description: "Exfoliating polish to smooth and brighten full arms.",
      },
      {
        name: "Body Polishing — Back to Waist",
        description: "Smoothing exfoliation and glow polish for back to waist.",
      },
      {
        name: "Body Polishing — Full Body",
        description: "Head-to-toe exfoliating body polish for silky, luminous skin.",
        tag: "Signature",
      },
    ],
  },
  {
    id: "hands-feet-nails",
    track: "salon",
    label: "Hands, Feet & Nail Luxury",
    subtitle: "Signature manicures, pedicures, gel polish, and nail extensions",
    image: "/images/nails-care.jpg",
    services: [
      {
        name: "Regular Manicure / Pedicure",
        group: "Hands & Feet (Manicure & Pedicure)",
        description: "Classic nail shaping, cuticle care, soak, massage, and polish.",
      },
      {
        name: "Spa - Milk Manicure / Pedicure",
        description: "Nourishing milk-infused spa soak, scrub, massage, and polish.",
      },
      {
        name: "Chocolate Manicure / Pedicure",
        description: "Rich chocolate exfoliation and hydrating massage ritual.",
      },
      {
        name: "Jelly Manicure / Pedicure",
        description: "Cushioning warm jelly soak to soften skin and soothe tired hands or feet.",
      },
      {
        name: "Icecream Manicure / Pedicure",
        description: "Indulgent spa manicure or pedicure ritual for deep hydration and glow.",
        tag: "Signature",
      },
      {
        name: "Cleanup (Cut & File)",
        description: "Quick nail trim, shaping, and buffing.",
      },
      {
        name: "Nail Polish",
        description: "Classic nail lacquer application.",
      },
      {
        name: "Gel Polish",
        group: "Nail Luxury",
        description: "High-gloss, chip-resistant UV gel colour.",
        tag: "Popular",
      },
      {
        name: "Gel Polish Removal",
        description: "Gentle soak-off gel removal protecting the natural nail plate.",
      },
      {
        name: "Gel Polish Removal + Re-Application",
        description: "Safe removal of existing gel polish followed by a fresh gel colour set.",
      },
      {
        name: "Nail Extension",
        description: "Custom-shaped nail extensions for added length and elegance.",
      },
      {
        name: "Acrylic Extension",
        description: "Durable sculpted acrylic extensions tailored to your preferred shape.",
      },
    ],
  },
  {
    id: "threading-waxing",
    track: "salon",
    label: "Threading & Waxing",
    subtitle: "Precision threading, Brazilian face waxing, and Honey & Premium body waxing",
    image: "/images/bridal-prep.jpg",
    services: [
      {
        name: "Threading — Eyebrows",
        group: "Threading",
        description: "Clean, face-flattering brow shaping.",
      },
      {
        name: "Threading — Forehead",
        description: "Quick, precise forehead hair removal.",
      },
      {
        name: "Threading — Upperlip",
        description: "Gentle upper-lip threading.",
      },
      {
        name: "Threading — Lowerlip",
        description: "Gentle lower-lip threading.",
      },
      {
        name: "Threading — Chin",
        description: "Clean chin threading.",
      },
      {
        name: "Threading — Neck",
        description: "Fine hair removal along the neck.",
      },
      {
        name: "Threading — Full Face",
        description: "Complete facial threading for smooth, even skin.",
      },
      {
        name: "Threading — Sides",
        description: "Sideburn and cheek-side threading.",
      },
      {
        name: "Face Waxing (Brazilian) — Full Face",
        group: "Face Waxing — Brazilian",
        description: "Gentle Brazilian peel-off wax for the full face.",
      },
      {
        name: "Face Waxing (Brazilian) — Upperlip",
        description: "Smooth Brazilian wax for upper lip.",
      },
      {
        name: "Face Waxing (Brazilian) — Lowerlip",
        description: "Smooth Brazilian wax for lower lip.",
      },
      {
        name: "Face Waxing (Brazilian) — Chin",
        description: "Gentle Brazilian wax for chin.",
      },
      {
        name: "Face Waxing (Brazilian) — Neck",
        description: "Gentle Brazilian wax for neck.",
      },
      {
        name: "Face Waxing (Brazilian) — Forehead",
        description: "Gentle Brazilian wax for forehead.",
      },
      {
        name: "Face Waxing (Brazilian) — Sides",
        description: "Gentle Brazilian wax for facial sides.",
      },
      {
        name: "Body Waxing — Underarms",
        group: "Body Waxing (Honey | Premium)",
        description: "Hygienic underarm waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Full Arms",
        description: "Smooth full-arm waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — 3/4 Arms",
        description: "Three-quarter arm waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Full Legs",
        description: "Full-leg waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — 3/4 Legs",
        description: "Three-quarter leg waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Half Legs",
        description: "Half-leg waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Midriff",
        description: "Gentle midriff waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Back to Waist",
        description: "Back-to-waist waxing in Honey or Premium wax.",
      },
      {
        name: "Body Waxing — Full Body",
        description: "Complete full-body waxing in Honey or Premium wax.",
        tag: "Popular",
      },
      {
        name: "Bikini Wax — Brazilian",
        description: "Hygienic Brazilian bikini wax for sensitive skin.",
      },
    ],
  },
  {
    id: "bridal-makeover",
    track: "makeup",
    label: "Makeover, Bridal & Saree Draping",
    subtitle: "Bridal and engagement makeovers, party glam, hairstyles, and saree draping",
    image: "/images/portfolio/bridal-traditional-01.webp",
    services: [
      {
        name: "Saree Draping (with Pleat Ironing)",
        description: "Crisp pleat ironing and precision saree draping for weddings and events.",
      },
      {
        name: "Saree Pre-pleating with Packing",
        description: "Ready-to-wear saree pre-pleating and neat box/travel packing.",
      },
      {
        name: "Hairstyle Basic",
        description: "Clean, classic bun, braid, or half-up hairstyle for occasions.",
      },
      {
        name: "Advance Hairstyle",
        description: "Detailed bridal or editorial updo, textured waves, and floral setting.",
      },
      {
        name: "Party Makeup",
        description: "Camera-ready party and guest makeup tailored to your outfit.",
      },
      {
        name: "Party Makeup + Hairstyle",
        description: "Complete party look with makeup and coordinated hairstyling.",
        tag: "Popular",
      },
      {
        name: "Engagement Makeover",
        description: "Luminous engagement and reception makeover with hairstyling and draping.",
      },
      {
        name: "Bridal Makeup",
        description: "Signature long-wear bridal makeover crafted for wedding photography and comfort.",
        tag: "Bridal",
      },
      {
        name: "Trial Makeup",
        description: "Pre-event consultation and makeup trial to finalize your bridal look.",
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is the difference between Keratin Repair and Amino Smoothing?",
    answer:
      "Keratin Repair is a deep-conditioning molecular treatment ideal for dry, frizzy, or colour-damaged hair—it restores softness and shine while keeping natural movement. Organic Amino Smoothing is a botanical amino-acid smoothing treatment best if you want sleek, straighter, humidity-proof hair for several months. Our stylists assess your hair texture in person before recommending the best fit.",
  },
  {
    question: "Do I need an appointment before visiting?",
    answer:
      "Walk-ins are always welcome during our daily hours (10:00 AM–8:00 PM), though we recommend booking in advance via WhatsApp or phone (+91 99000 85584) for Amino Smoothing, Keratin, and Bridal consultations so we can reserve dedicated time for you.",
  },
  {
    question: "How early should I book my Bridal or Engagement makeup?",
    answer:
      "We recommend reserving your wedding or engagement dates 4–8 weeks in advance. This also gives us time to plan your pre-bridal skin and hair treatments so your hair and skin are at their best on the big day.",
  },
  {
    question: "Where is D's Aqua Beauty Salon For Women located?",
    answer:
      "We are located on the 1st Floor of Idhaya Complex, 14, Hennur Bagalur Main Rd, Geddalahalli, Rammana Layout, Kothanur, Bengaluru 560077—easily accessible from Hennur, Kothanur, Kalyan Nagar, and Byrathi.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Did my Keratin repair here and my frizz completely disappeared without my hair feeling flat. The studio is calm, hygienic, and the stylists genuinely listen.",
    author: "Ananya R.",
    service: "Keratin Repair Treatment",
  },
  {
    quote:
      "Booked D's Aqua for my sister's engagement makeup and saree draping. Soft, natural glow that stayed fresh all evening in Bengaluru humidity.",
    author: "Meghna K.",
    service: "Engagement Makeup",
  },
  {
    quote:
      "My go-to women's salon on Hennur Main Road for facials and hair smoothing. Calm atmosphere, punctual appointments, and transparent consultation.",
    author: "Priya S.",
    service: "Amino Smoothing & Facial",
  },
];


export interface SalonTransformation {
  src: string;
  alt: string;
  label: string;
  title: string;
  orientation: "portrait" | "landscape" | "square";
  bookingService: string;
}

export const SALON_TRANSFORMATIONS: SalonTransformation[] = [
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.23.45 PM.jpeg",
    alt: "Before and after hair smoothing and keratin straightening transformation",
    label: "Hair Smoothing · Before & After",
    title: "Frizz-Free Mirror Gloss",
    orientation: "landscape",
    bookingService: "Hair Smoothening",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.22 PM (1).jpeg",
    alt: "Sleek, glossy straight hair after smoothing treatment at D's Aqua Salon",
    label: "Smoothing · After Result",
    title: "Silken Straight Finish",
    orientation: "portrait",
    bookingService: "Hair Smoothening",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM.jpeg",
    alt: "Before and after keratin hair straightening transformation in the salon",
    label: "Keratin · Before & After",
    title: "Keratin Molecular Repair",
    orientation: "portrait",
    bookingService: "Hair Spa — Hydra Therapy",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.22 PM.jpeg",
    alt: "Before and after dimensional balayage highlights and voluminous curls",
    label: "Colour & Curls · Before & After",
    title: "Dimensional Balayage Waves",
    orientation: "square",
    bookingService: "Highlights — Pre-lightening with Colour",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.24 PM (1).jpeg",
    alt: "Back view of glossy caramel balayage highlights with soft bouncy curls",
    label: "Hairstyling & Colour",
    title: "Caramel Highlights & Curls",
    orientation: "square",
    bookingService: "Curl Setting",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.24 PM.jpeg",
    alt: "Precision wet haircut and layering in progress at D's Aqua Salon",
    label: "Precision Haircut",
    title: "Custom Layered Shaping",
    orientation: "portrait",
    bookingService: "Advance Haircut + Hairwash + Blowdry",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM (2).jpeg",
    alt: "Stylist with happy client showcasing soft balayage waves in salon chair",
    label: "Salon Experience",
    title: "One-on-One Styling",
    orientation: "portrait",
    bookingService: "Advance Haircut + Blowdry",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.23.09 PM.jpeg",
    alt: "Aesthetician performing an advanced HydraFacial skin treatment",
    label: "Skin & Facials",
    title: "Advance Galvanic & Hydra Ritual",
    orientation: "landscape",
    bookingService: "Korean Glass Skin Facial + Eye Rejuvenation (Galvanic)",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.22.23 PM (1).jpeg",
    alt: "Before and after skin clarity and brightening facial transformation",
    label: "Skin Clarity · Before & After",
    title: "Radiant Skin Renewal",
    orientation: "portrait",
    bookingService: "Glow Cleanup",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.31.08 PM.jpeg",
    alt: "Therapist performing a soothing head oil and scalp massage in candlelit spa",
    label: "Scalp & Spa Ritual",
    title: "Relaxing Head Massage",
    orientation: "landscape",
    bookingService: "Head Oil Massage with Steam + Hairwash",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.31.35 PM.jpeg",
    alt: "Client enjoying a nourishing hair spa and conditioning lather at the wash basin",
    label: "Hair Spa",
    title: "Hydra Conditioning Wash",
    orientation: "portrait",
    bookingService: "Hair Spa — Hydra Therapy",
  },
  {
    src: "/images/WhatsApp Image 2026-12-16 at 9.31.08 PM 2.jpeg",
    alt: "Relaxing hair wash and warm water rinse at D's Aqua Salon",
    label: "Hairwash & Care",
    title: "Soothing Basin Rinse",
    orientation: "portrait",
    bookingService: "Hair Wash + Conditioning + Dry",
  },
];

export const PORTFOLIO_CATEGORIES: { id: "all" | PortfolioCategory; label: string }[] = [
  { id: "all", label: "All Looks" },
  { id: "traditional-bridal", label: "Traditional Bridal" },
  { id: "christian-bridal", label: "Christian Bridal" },
  { id: "party-makeup", label: "Party & Occasion" },
  { id: "baby-shower", label: "Baby Shower & Draping" },
];

export const MAKEOVER_PORTFOLIO: PortfolioLook[] = [
  {
    src: "/images/portfolio/bridal-traditional-01.webp",
    alt: "Traditional South Indian bridal makeup with gold silk saree and sheer veil",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
    featured: true,
  },
  {
    src: "/images/portfolio/christian-bride-01.webp",
    alt: "Christian bridal makeup with pearl gown and tiara on dark studio backdrop",
    category: "christian-bridal",
    categoryLabel: "Christian Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
    featured: true,
  },
  {
    src: "/images/portfolio/party-makeup-01.webp",
    alt: "Party and reception glam makeup with soft curls and silver gown",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup + Hairstyle",
    featured: true,
  },
  {
    src: "/images/portfolio/bridal-traditional-02.webp",
    alt: "Traditional bridal makeover look at D's Aqua Beauty Salon",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
    featured: true,
  },
  {
    src: "/images/portfolio/baby-shower-01.webp",
    alt: "Baby shower traditional saree draping and festive makeover collage",
    category: "baby-shower",
    categoryLabel: "Baby Shower & Draping",
    orientation: "landscape",
    bookingService: "Saree Draping (with Pleat Ironing)",
    featured: true,
  },
  {
    src: "/images/portfolio/christian-bride-02.webp",
    alt: "Christian bridal makeup before and after transformation",
    category: "christian-bridal",
    categoryLabel: "Christian Bridal",
    orientation: "landscape",
    bookingService: "Bridal Makeup",
    featured: true,
  },
  {
    src: "/images/portfolio/party-makeup-02.webp",
    alt: "Evening party makeup and hairstyling look",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup + Hairstyle",
    featured: true,
  },
  {
    src: "/images/portfolio/baby-shower-03.webp",
    alt: "Baby shower floral braided hairstyle and silk saree draping",
    category: "baby-shower",
    categoryLabel: "Baby Shower & Draping",
    orientation: "landscape",
    bookingService: "Advance Hairstyle",
    featured: true,
  },
  {
    src: "/images/portfolio/bridal-traditional-03.webp",
    alt: "Traditional bridal saree draping and classic bridal makeup",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/bridal-traditional-04.webp",
    alt: "Traditional bridal portrait with floral hair adornment and jewellery",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/bridal-traditional-05.webp",
    alt: "Luminous traditional bridal makeover",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/bridal-traditional-06.webp",
    alt: "Traditional wedding bridal makeup and hairstyling",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/bridal-traditional-07.webp",
    alt: "Classic South Indian bridal glam",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/bridal-traditional-08.webp",
    alt: "Signature traditional bridal makeup and saree draping",
    category: "traditional-bridal",
    categoryLabel: "Traditional Bridal",
    orientation: "portrait",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/christian-bride-03.webp",
    alt: "Christian bride makeup and veil styling showcase",
    category: "christian-bridal",
    categoryLabel: "Christian Bridal",
    orientation: "landscape",
    bookingService: "Bridal Makeup",
  },
  {
    src: "/images/portfolio/party-makeup-03.webp",
    alt: "Occasion makeup and hairstyling showcase",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "landscape",
    bookingService: "Party Makeup + Hairstyle",
  },
  {
    src: "/images/portfolio/party-makeup-04.webp",
    alt: "Soft-glam party makeup portrait",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup",
  },
  {
    src: "/images/portfolio/party-makeup-05.webp",
    alt: "Festive party makeup and saree styling",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup + Hairstyle",
  },
  {
    src: "/images/portfolio/party-makeup-06.webp",
    alt: "Guest and bridesmaid party makeup look",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup",
  },
  {
    src: "/images/portfolio/party-makeup-07.webp",
    alt: "Editorial party makeup and waves",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup + Hairstyle",
  },
  {
    src: "/images/portfolio/party-makeup-08.webp",
    alt: "Reception and party glam look",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Engagement Makeover",
  },
  {
    src: "/images/portfolio/party-makeup-09.webp",
    alt: "Classic evening party makeup",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup",
  },
  {
    src: "/images/portfolio/party-makeup-10.webp",
    alt: "Party makeup and traditional outfit styling",
    category: "party-makeup",
    categoryLabel: "Party & Occasion",
    orientation: "portrait",
    bookingService: "Party Makeup + Hairstyle",
  },
  {
    src: "/images/portfolio/baby-shower-02.webp",
    alt: "Baby shower traditional makeup and saree draping",
    category: "baby-shower",
    categoryLabel: "Baby Shower & Draping",
    orientation: "landscape",
    bookingService: "Saree Draping (with Pleat Ironing)",
  },
];
