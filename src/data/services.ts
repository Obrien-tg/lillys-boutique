export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  detail: string;
  featured?: boolean;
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
  },
  {
    id: "nail-care",
    name: "Nail care",
    category: "Everyday rituals",
    description:
      "A simple reset for natural nails: tidy, nourishing, and quietly confidence-building.",
    detail:
      "Ideal for regular upkeep or a little time set aside just for yourself.",
  },
  {
    id: "personalised",
    name: "A little something personal",
    category: "By request",
    description:
      "Have something special in mind? Share a few details and Lilly can help you explore it.",
    detail:
      "Availability and the best approach can be confirmed when your appointment is discussed.",
  },
];
