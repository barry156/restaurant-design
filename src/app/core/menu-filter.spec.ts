import { DISHES } from './data';
import { filterDishes } from './menu-filter';

describe('filterDishes', () => {
  it('returns everything without filters', () => {
    expect(filterDishes(DISHES, { category: 'alle', diets: [] })).toHaveLength(DISHES.length);
  });

  it('filters by category', () => {
    expect(filterDishes(DISHES, { category: 'desserts', diets: [] }).every((d) => d.category === 'desserts')).toBe(true);
  });

  it('requires all selected diets', () => {
    const result = filterDishes(DISHES, { category: 'alle', diets: ['vegetarisch', 'glutenfrei'] });
    expect(result.map((d) => d.name)).toEqual(['Burrata mit Trüffel', 'Gartensalat', 'Rotwein (0,2 l)', 'Frisch gepresster Saft']);
  });

  it('treats vegan dishes as vegetarian', () => {
    expect(filterDishes(DISHES, { category: 'vorspeisen', diets: ['vegetarisch'] }).map((d) => d.name)).toContain('Tomaten-Bruschetta');
  });
});
