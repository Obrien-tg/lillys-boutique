// TODO: replace with the real production domain before launch
const siteUrl = "https://lillysboutique.example";

export const site = {
  name: "Lilly's Boutique",
  owner: "Lilly T Gwanyanya",
  url: siteUrl,
  description:
    "A gentle space for cosmetic care, thoughtful nail artistry, and unhurried moments of self-care.",
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizeWhatsAppNumber(value: string): string | undefined {
  const compact = value.trim().replace(/[\s()-]/g, "");
  if (!/^\+?[1-9]\d{7,14}$/.test(compact)) return undefined;
  return compact.replace(/^\+/, "");
}

const email = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() ?? "";
const whatsappNumber = normalizeWhatsAppNumber(
  import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? "",
);

export const contact = {
  whatsappUrl:
    import.meta.env.PUBLIC_WHATSAPP_ENABLED === "true" && whatsappNumber
      ? `https://wa.me/${whatsappNumber}`
      : undefined,
  email:
    import.meta.env.PUBLIC_CONTACT_EMAIL_ENABLED === "true" &&
    isValidEmail(email)
      ? email
      : undefined,
  location: import.meta.env.PUBLIC_LOCATION_LABEL?.trim() || undefined,
};
