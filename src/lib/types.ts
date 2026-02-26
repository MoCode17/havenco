export interface Property {
  id: number;
  slug: string;
  title: string;
  location: string;
  price: string;
  priceValue: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  images: string[];
  description: string;
  features: string[];
  amenities: string[];
  agent: TeamMember;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  phone: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  id: number;
  number: string;
  title: string;
  description: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
}

export interface Award {
  title: string;
  organization: string;
  year: string;
}
