export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  tall?: boolean;
}

export const BUSINESS_INFO = {
  name: "JR Rosales Landscape",
  phoneDisplay: "901-461-5338",
  phoneHref: "tel:9014615338",
  address: "3027 Joyce Ln, Memphis, TN 38116",
  hours: "Monday–Saturday, 7:00 AM–5:00 PM",
  rating: "5.0",
  reviewCount: 7,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "lawn-mowing",
    title: "Lawn Mowing & Maintenance",
    description:
      "Keep lawns neat, healthy, and professionally maintained.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "sod-installation",
    title: "Sod Installation",
    description:
      "Transform outdoor spaces with fresh grass and professional sod installation.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "landscape-design",
    title: "Landscape Design & Installation",
    description:
      "Create beautiful outdoor environments with landscaping and garden improvements.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: "mulching",
    title: "Mulching",
    description:
      "Refresh landscape beds with quality mulch installations.",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "trimming-maintenance",
    title: "Trimming & Landscape Maintenance",
    description:
      "Maintain clean, attractive outdoor spaces through professional trimming and upkeep.",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "wood-fencing",
    title: "Wood Fencing",
    description:
      "Improve privacy and property appearance with wood fencing solutions.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "leaf-cleanup",
    title: "Leaf Cleanup",
    description:
      "Keep properties tidy with seasonal leaf collection and cleanup.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "snow-removal",
    title: "Snow Removal",
    description:
      "Help maintain accessible outdoor areas during winter weather.",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "grading-resloping",
    title: "Grading & Resloping",
    description:
      "Improve outdoor property layouts and ground conditions.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "grass-seeding",
    title: "Grass Seeding",
    description:
      "Support fuller, healthier lawn growth through grass seeding.",
    image:
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=900&q=80",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Fresh Sod Installations",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "g2",
    title: "Beautifully Maintained Lawns",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g3",
    title: "Mulched Flower Beds",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g4",
    title: "Landscaped Residential Properties",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    tall: true,
  },
  {
    id: "g5",
    title: "Wood Fencing Projects",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "g6",
    title: "Garden & Outdoor Transformations",
    category: "Illustrative Placeholder",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Family-Owned Business",
    description: "A personal and customer-focused approach.",
  },
  {
    title: "Residential & Commercial",
    description: "Landscaping solutions for different properties.",
  },
  {
    title: "Versatile Services",
    description: "Multiple outdoor maintenance and improvement services.",
  },
  {
    title: "Free Estimates",
    description: "An easy way to discuss projects and budgets.",
  },
];

export const SERVICE_AREAS = [
  "Memphis, Tennessee",
  "Olive Branch, Mississippi",
  "DeSoto County, Mississippi",
  "Surrounding Tennessee and Mississippi communities",
];