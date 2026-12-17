const siteUrl =
  (
    import.meta.env.PUBLIC_SITE_URL?.trim() ||
    "https://lillys-boutique.netlify.app"
  ).replace(/\/+$/, "");

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  detail: string;
  duration: string;
  price: string;
  featured?: boolean;
};

export type SocialLink = {
  name: string;
  url: string;
};

export const site = {
  name: "Lilly's Boutique",
  owner: "Lilly T Gwanyanya",
  url: siteUrl,
  tagline: "A little room for you",
  description:
    "A gentle space for cosmetic care, thoughtful nail artistry, and unhurried moments of self-care.",
  social: {
    instagram: "https://www.instagram.com/lillybeautybar_boutique",
  },
};

export const privateBooking = {
  // PRIVATE: used only behind the /book/ form. Never render this value in public UI or metadata.
  whatsappNumberE164: "+27656502954",
};

export const services: Service[] = [
  {
    id: "cosmetic-care",
    name: "Cosmetic care",
    category: "Skin & beauty",
    description:
      "A considered moment to refresh, restore, and feel at home in your skin.",
    detail:
      "A welcoming consultation helps shape a care experience around your needs and comfort.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
    featured: true,
  },
  {
    id: "manicure",
    name: "Manicure",
    category: "Nail artistry",
    description:
      "Careful shaping, thoughtful colour, and a polished finish made to feel like you.",
    detail:
      "Choose a clean, natural look or bring along a colour inspiration to make it your own.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
    featured: true,
  },
  {
    id: "gel-acrylic",
    name: "Gel & acrylic",
    category: "Nail artistry",
    description:
      "Beautifully finished enhancements, from understated elegance to a little extra length.",
    detail:
      "Your preferred shape, length, and finish can be discussed when you make an enquiry.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
    featured: true,
  },
  {
    id: "pedicure",
    name: "Pedicure",
    category: "Rest & renewal",
    description:
      "A restorative pause for your feet, finished with the colour or care you love.",
    detail:
      "A gentle, unhurried treatment focused on comfort and a neat, refreshed finish.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
  },
  {
    id: "nail-care",
    name: "Nail care",
    category: "Everyday rituals",
    description:
      "A simple reset for natural nails: tidy, nourishing, and quietly confidence-building.",
    detail:
      "Ideal for regular upkeep or a little time set aside just for yourself.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
  },
  {
    id: "personalised",
    name: "A little something personal",
    category: "By request",
    description:
      "Have something special in mind? Share a few details and Lilly can help you explore it.",
    detail:
      "Availability and the best approach can be confirmed when your appointment is discussed.",
    duration: "To be confirmed",
    price: "Confirmed on enquiry",
  },
];

export const publicRoutes = [
  "/",
  "/services/",
  "/gallery/",
  "/about/",
  "/contact/",
  "/book/",
] as const;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const email = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() ?? "";

export const contact = {
  // TODO: publish only email, phone, address, hours, and socials confirmed by the owner.
  email:
    import.meta.env.PUBLIC_CONTACT_EMAIL_ENABLED === "true" &&
    isValidEmail(email)
      ? email
      : undefined,
  location: import.meta.env.PUBLIC_LOCATION_LABEL?.trim() || undefined,
  // TODO: replace with confirmed opening hours when provided.
  hours: "Please enquire for current appointment availability.",
  socials: [
    { name: "Instagram", url: site.social.instagram },
  ] as SocialLink[],
};
