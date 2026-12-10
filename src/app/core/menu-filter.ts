import { Category, Diet, Dish } from './models';

export interface MenuFilter {
  category: Category | 'alle';
  diets: Diet[];
}

/** A dish matches when it is in the category and satisfies *all* selected diets. */
export function filterDishes(dishes: Dish[], { category, diets }: MenuFilter): Dish[] {
  return dishes.filter(
    (d) => (category === 'alle' || d.category === category) && diets.every((diet) => d.diets.includes(diet) || (diet === 'vegetarisch' && d.diets.includes('vegan'))),
  );
}
