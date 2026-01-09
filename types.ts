export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  benefits: string;
  imageAlt: string;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  imageAlt: string;
  image: string; // Main thumbnail
  gallery: string[]; // Additional project images
}

export interface Testimonial {
  id: string;
  name: string;
  projectType: string;
  location: string;
  date: string;
  text: string;
  image?: string; // Client project image
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  images: string[]; // Array of images for this step
}

export interface Advantage {
  title: string;
  description: string;
}