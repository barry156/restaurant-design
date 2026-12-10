import { Category, Diet, Dish, Location } from './models';

const img = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'vorspeisen', label: 'Vorspeisen' },
  { id: 'hauptgerichte', label: 'Hauptgerichte' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'getraenke', label: 'Getränke' },
];

export const DIETS: { id: Diet; label: string }[] = [
  { id: 'vegetarisch', label: 'Vegetarisch' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'glutenfrei', label: 'Glutenfrei' },
];

export const DISHES: Dish[] = [
  { id: 1, name: 'Burrata mit Trüffel', description: 'Cremige Burrata, schwarzer Trüffel, Heirloom-Tomaten und Basilikum', price: 14.5, image: img(29380175), category: 'vorspeisen', diets: ['vegetarisch', 'glutenfrei'] },
  { id: 2, name: 'Gartensalat', description: 'Blattsalate vom Markt, Radieschen, Kräuter und Honig-Senf-Dressing', price: 11, image: img(20085552), category: 'vorspeisen', diets: ['vegetarisch', 'glutenfrei'] },
  { id: 3, name: 'Tomaten-Bruschetta', description: 'Geröstetes Brot mit Tomaten, Knoblauch, Basilikum und Olivenöl', price: 9.5, image: img(2532006), category: 'vorspeisen', diets: ['vegan'] },
  { id: 4, name: 'Wolfsbarsch', description: 'Auf der Haut gebraten, mit Safran-Risotto und Zitronen-Butter', price: 28, image: img(19287917), category: 'hauptgerichte', diets: ['glutenfrei'] },
  { id: 5, name: 'Ribeye vom Grill', description: 'Mit Rosmarin-Kartoffeln und gegrilltem Gemüse', price: 32, image: img(28292008), category: 'hauptgerichte', diets: ['glutenfrei'] },
  { id: 6, name: 'Lachs mit Spargel', description: 'Gegrillter Lachs, grüner Spargel, Hollandaise und Kartoffelgratin', price: 26.5, image: img(5152283), category: 'hauptgerichte', diets: [] },
  { id: 7, name: 'Schokoladen-Fondant', description: 'Flüssiger Kern, Vanilleeis und Himbeer-Coulis', price: 9.5, image: img(5638547), category: 'desserts', diets: ['vegetarisch'] },
  { id: 8, name: 'Erdbeer-Tarte', description: 'Mürbeteig, Vanillecreme und frische Erdbeeren', price: 8.5, image: img(18613262), category: 'desserts', diets: ['vegetarisch'] },
  { id: 9, name: 'Käsekuchen', description: 'Cremiger Käsekuchen mit Erdbeeren und Minze', price: 8, image: img(33520598), category: 'desserts', diets: ['vegetarisch'] },
  { id: 10, name: 'Rotwein (0,2 l)', description: 'Wechselnde Auswahl aus Pfalz, Mosel und Italien', price: 6.5, image: img(14465764), category: 'getraenke', diets: ['vegan', 'glutenfrei'] },
  { id: 11, name: 'Craft Beer (0,33 l)', description: 'Regionale Brauereien aus dem Saarland', price: 5.5, image: img(1267681), category: 'getraenke', diets: ['vegan'] },
  { id: 12, name: 'Frisch gepresster Saft', description: 'Orange, Apfel-Karotte oder Saison', price: 4.5, image: img(14510445), category: 'getraenke', diets: ['vegan', 'glutenfrei'] },
];

export const LOCATIONS: Location[] = [
  { id: 'saarbruecken', name: 'Saarbrücken', address: 'Bahnhofstraße, 66111 Saarbrücken', image: img(29000046), seats: 40 },
  { id: 'trier', name: 'Trier', address: 'Nähe Hauptmarkt, 54290 Trier', image: img(18823963), seats: 32 },
  { id: 'kaiserslautern', name: 'Kaiserslautern', address: 'Nähe Stiftsplatz, 67655 Kaiserslautern', image: img(17057034), seats: 28 },
];

export const OPENING_HOURS = [
  { days: 'Dienstag – Freitag', hours: '12:00 – 14:30 · 18:00 – 22:30' },
  { days: 'Samstag & Sonntag', hours: '12:00 – 22:30' },
  { days: 'Montag', hours: 'Ruhetag' },
];
