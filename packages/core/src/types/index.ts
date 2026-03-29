export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed?: string;
  gender: string;
  isNeutered: boolean;
  weight?: number;
  color?: string;
  microchipNumber?: string;
  allergies?: string;
  ownerId: string;
  birthDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MedicalRecord {
  id: string;
  petId: string;
  diagnosis: string;
  date: Date;
}

export interface BreedImage {
  id: string;
  width: number;
  height: number;
  url: string;
}

export interface Breed {
  id: string | number;
  name: string;
  temperament?: string;
  origin?: string;
  life_span?: string;
  description?: string;
  image?: BreedImage;
  reference_image_id?: string;
}

