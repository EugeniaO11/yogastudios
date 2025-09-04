// Type definitions
interface Teacher {
  id: number;
  name: string;
  specialties: string[];
  experience: string;
  location: string;
  rating: number;
  hourlyRate: string;
  bio: string;
  certifications: string[];
  availability: string[];
  email?: string;
  phone?: string;
}

interface Studio {
  id: number;
  name: string;
  location: string;
  type: string;
  size: string;
  seeking: string[];
  rate: string;
  contact: string;
  description: string;
  requirements: string[];
  email?: string;
  phone?: string;
}
