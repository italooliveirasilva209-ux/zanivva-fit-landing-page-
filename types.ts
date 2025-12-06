export interface PricingPackage {
  id: number;
  items: number;
  price: number;
  originalPrice: number;
  bestValue?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FormData {
  packageId: number;
  fullName: string;
  whatsapp: string;
  email: string;
  deliveryDate: string;
  address: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  observations: string;
}