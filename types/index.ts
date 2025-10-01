export interface Obstacle {
  id: string;
  title: string;
  description?: string;
  latitude: number | null;
  longitude: number | null;
  photoUri: string | null;
  createdAt: string;
}

export interface ContactType {
  name: string;
  phone: string;
}
