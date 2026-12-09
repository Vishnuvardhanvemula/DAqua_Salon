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
  price?: string;
  tag?: string;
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
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Idhaya+Complex+14+Hennur+Bagalur+Main+Rd+Geddalahalli+Kothanur+Bengaluru+560077",
} as const;

export const TRACK_PILLARS: TrackPillar[] = [
  {
    id: "salon",
    index: "01",
    eyebrow: "Hair · Skin · Nails",
    title: "Salon Services",
    subtitle: "Nanoplastia, Keratin repair, precision cuts, facials & nail care.",
    highlights: ["Hair Couture & Colour", "Nanoplastia & Keratin", "Skin & Nails"],
    image: "/images/hair-botox.jpg",
    href: "/services?track=salon",
  },
  {
    id: "makeup",
    index: "02",
    eyebrow: "Bridal · Occasion",
    title: "Makeup Services",
    subtitle: "HD & airbrush bridal artistry, engagement glam & saree draping.",
    highlights: ["Signature Bridal", "Engagement Glam", "Saree Draping"],
    image: "/images/bridal-couture.jpg",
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
    image: "/images/hair-layered.jpg",
  },
  {
    id: "nanoplastia",
    eyebrow: "Signature Treatment 02",
    title: "Nanoplastia Smoothing",
    subtitle: "Next-generation organic amino smoothing with mirror-like gloss",
    description:
      "A gentle, aldehyde-free smoothing treatment powered by organic amino acids and botanical extracts. Nanoplastia aligns the hair cuticle from within, leaving unruly or wavy hair sleek, supple, and radiant for months.",
    benefits: [
      "100% gentle formula—no harsh fumes or heavy stiffness",
      "Long-lasting sleekness with healthy, natural ends",
      "Cuts daily blow-dry and styling time in half",
    ],
    image: "/images/hair-straightening.jpg",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair-couture",
    track: "salon",
    label: "Hair Couture & Colour",
    subtitle: "Tailored cuts, dimensional colour, and effortless editorial styling",
    image: "/images/hair-couture.jpg",
    services: [
      {
        name: "Bespoke Haircut & Blow-Dry",
        description:
          "Precision cut mapped to your face structure, hair density, and everyday styling routine.",
        duration: "60 mins",
        tag: "Popular",
      },
      {
        name: "Global Colour & Root Touch-Up",
        description:
          "Rich, ammonia-gentle colour formulations for seamless grey coverage and glossy depth.",
        duration: "90–120 mins",
      },
      {
        name: "Balayage & Dimensional Highlights",
        description:
          "Hand-painted sun-lit ribbons and soft tonal blends customized to complement Indian skin undertones.",
        duration: "150+ mins",
        tag: "Signature",
      },
      {
        name: "Occasion Blow-Dry, Curls & Waves",
        description:
          "Voluminous salon blowouts, Hollywood waves, or sleek glass-hair finishing for events.",
        duration: "45 mins",
      },
    ],
  },
  {
    id: "hair-rituals",
    track: "salon",
    label: "Nanoplastia & Hair Treatments",
    subtitle: "Restorative hair science for strength, hydration, and mirror shine",
    image: "/images/hair-styling.jpg",
    services: [
      {
        name: "Keratin Deep-Repair Therapy",
        description:
          "Intensive fibre-filling treatment that revives dry, frizzy, or chemically processed hair.",
        duration: "120–150 mins",
        tag: "Bestseller",
      },
      {
        name: "Nanoplastia Smoothing Treatment",
        description:
          "Organic amino-acid smoothing for sleek, frizz-free, luminous hair without harsh chemicals.",
        duration: "150–180 mins",
        tag: "Bestseller",
      },
      {
        name: "Revive & Restore Hair Spa",
        description:
          "Deep scalp massage, steam infusion, and lipid mask to replenish moisture and soothe tension.",
        duration: "60 mins",
      },
      {
        name: "Targeted Scalp Detox Treatment",
        description:
          "Purifying exfoliation and hydration therapy to balance scalp health and support stronger roots.",
        duration: "50 mins",
      },
    ],
  },
  {
    id: "skin-rituals",
    track: "salon",
    label: "Skin & Facial Treatments",
    subtitle: "Calming, glow-restoring therapies tailored for radiant skin",
    image: "/images/spa-care.jpg",
    services: [
      {
        name: "D's Aqua Signature Glow Facial",
        description:
          "Multi-step lymphatic facial massage, gentle exfoliation, and hydrating serum infusion for instant luminosity.",
        duration: "75 mins",
        tag: "Signature",
      },
      {
        name: "Hydra-Calm Botanical Cleanup",
        description:
          "Deep pore cleansing, blackhead care, and soothing botanical mask for refreshed, balanced skin.",
        duration: "45 mins",
      },
      {
        name: "De-Tan & Brightening Treatment",
        description:
          "Gentle lactic & botanical brightening therapy to even skin tone and restore natural radiance.",
        duration: "45 mins",
      },
      {
        name: "Pre-Bridal Skin Readiness Program",
        description:
          "Curated multi-session glow regimen timed ahead of your wedding or engagement festivities.",
        duration: "Custom Plan",
      },
    ],
  },
  {
    id: "bridal-makeup",
    track: "makeup",
    label: "Bridal & Occasion Makeup",
    subtitle: "Timeless, camera-ready artistry for weddings, engagements & celebrations",
    image: "/images/bridal-studio.jpg",
    services: [
      {
        name: "Signature Bridal Makeover",
        description:
          "Long-wear, breathable HD or airbrush-finish bridal makeup, hairstyling, floral setting, and dupatta/saree draping.",
        duration: "180 mins",
        tag: "Bridal",
      },
      {
        name: "Engagement & Reception Glam",
        description:
          "Soft-glam or statement editorial looks tailored to your outfit, lighting, and personal comfort.",
        duration: "120 mins",
      },
      {
        name: "Party & Bridesmaid Styling",
        description:
          "Refined makeup and hairstyling for family members, bridesmaids, and festive occasions.",
        duration: "75 mins",
      },
      {
        name: "Saree Draping & Hair Adornment",
        description:
          "Precision pleating, box-folding, and traditional or modern floral hair styling.",
        duration: "40 mins",
      },
    ],
  },
  {
    id: "nails-essentials",
    track: "salon",
    label: "Nails & Beauty Essentials",
    subtitle: "Polished finishing touches and everyday self-care in serene comfort",
    image: "/images/nails-care.jpg",
    services: [
      {
        name: "Luxury Spa Manicure & Pedicure",
        description:
          "Warm soak, cuticle care, exfoliating scrub, relaxing massage, and long-wear polish.",
        duration: "60–75 mins",
      },
      {
        name: "Gel Extensions & Nail Art",
        description:
          "Custom-shaped gel extensions, French tips, chrome accents, and minimalist bridal nail art.",
        duration: "90 mins",
        tag: "Popular",
      },
      {
        name: "Gentle Waxing & Threading",
        description:
          "Hygienic, skin-soothing Rica / gentle wax sessions and precision brow shaping.",
        duration: "20–45 mins",
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is the difference between Keratin Repair and Nanoplastia?",
    answer:
      "Keratin Repair is a deep-conditioning molecular treatment ideal for dry, frizzy, or colour-damaged hair—it restores softness and shine while keeping natural movement. Nanoplastia is an organic amino-acid smoothing treatment best if you want sleek, straighter, humidity-proof hair for several months. Our stylists assess your hair texture in person before recommending the best fit.",
  },
  {
    question: "Do I need an appointment before visiting?",
    answer:
      "Walk-ins are always welcome during our daily hours (10:00 AM–8:00 PM), though we recommend booking in advance via WhatsApp or phone (+91 99000 85584) for Nanoplastia, Keratin, and Bridal consultations so we can reserve dedicated time for you.",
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
      "My go-to women's salon on Hennur Main Road for facials and Nanoplastia. Calm atmosphere, punctual appointments, and transparent consultation.",
    author: "Priya S.",
    service: "Nanoplastia & Facial",
  },
];
