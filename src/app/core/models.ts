export type Category = 'vorspeisen' | 'hauptgerichte' | 'desserts' | 'getraenke';
export type Diet = 'vegetarisch' | 'vegan' | 'glutenfrei';

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  diets: Diet[];
}

export interface Location {
  id: 'saarbruecken' | 'trier' | 'kaiserslautern';
  name: string;
  address: string;
  image: string;
  seats: number;
}

export interface ReservationRequest {
  name: string;
  email: string;
  phone: string;
  guests: number;
  locationId: Location['id'];
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  notes: string;
}

export interface Reservation extends ReservationRequest {
  id: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}
