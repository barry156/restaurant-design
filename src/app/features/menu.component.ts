import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CATEGORIES, DIETS, DISHES } from '../core/data';
import { filterDishes } from '../core/menu-filter';
import { Category, Diet } from '../core/models';

@Component({
  selector: 'app-menu',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <header class="page-header">
        <h1>Speisekarte</h1>
        <p>Alle Gerichte werden frisch zubereitet. Fragen Sie uns gern nach Allergenen.</p>
      </header>

      <div class="filters">
        <div role="group" aria-label="Kategorie" class="chips">
          <button type="button" class="chip" [attr.aria-pressed]="category() === 'alle'" (click)="category.set('alle')">Alle</button>
          @for (c of categories; track c.id) {
            <button type="button" class="chip" [attr.aria-pressed]="category() === c.id" (click)="category.set(c.id)">{{ c.label }}</button>
          }
        </div>
        <fieldset class="diets">
          <legend class="sr-only">Ernährung</legend>
          @for (d of diets; track d.id) {
            <label class="check">
              <input type="checkbox" [checked]="selectedDiets().includes(d.id)" (change)="toggleDiet(d.id)" />
              {{ d.label }}
            </label>
          }
        </fieldset>
      </div>

      <p class="muted count" aria-live="polite">{{ dishes().length }} {{ dishes().length === 1 ? 'Gericht' : 'Gerichte' }}</p>

      @if (dishes().length) {
        <ul class="grid">
          @for (dish of dishes(); track dish.id) {
            <li class="card dish">
              <img [src]="dish.image" alt="" loading="lazy" width="600" height="400" />
              <div class="body">
                <div class="title-row">
                  <h2>{{ dish.name }}</h2>
                  <span class="price">{{ dish.price | currency: 'EUR' }}</span>
                </div>
                <p class="muted">{{ dish.description }}</p>
                @if (dish.diets.length) {
                  <ul class="tags" aria-label="Eigenschaften">
                    @for (tag of dish.diets; track tag) { <li>{{ tag }}</li> }
                  </ul>
                }
              </div>
            </li>
          }
        </ul>
      } @else {
        <p class="empty card">Keine Gerichte für diese Auswahl. <button type="button" class="reset" (click)="reset()">Filter zurücksetzen</button></p>
      }
    </div>
  `,
  styles: `
    .filters { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; align-items: center; }
    .chips { display: flex; flex-wrap: wrap; gap: .5rem; }
    .chip { font: inherit; font-weight: 600; padding: .5rem 1.1rem; border-radius: 999px; border: 1.5px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; }
    .chip[aria-pressed='true'] { background: var(--primary); border-color: var(--primary); color: #fff; }
    .diets { border: 0; padding: 0; display: flex; gap: 1rem; flex-wrap: wrap; }
    .check { display: inline-flex; align-items: center; gap: .4rem; cursor: pointer; }
    .check input { width: 1.1rem; height: 1.1rem; accent-color: var(--primary); }
    .count { margin-block: 1.5rem 1rem; }
    .grid { list-style: none; padding: 0; display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
    .dish { overflow: hidden; display: flex; flex-direction: column; }
    .dish img { aspect-ratio: 3 / 2; object-fit: cover; width: 100%; height: auto; }
    .body { padding: 1.25rem; display: grid; gap: .5rem; }
    .title-row { display: flex; justify-content: space-between; gap: 1rem; align-items: baseline; }
    h2 { font-size: 1.2rem; }
    .price { font-weight: 700; color: var(--primary); white-space: nowrap; }
    .tags { list-style: none; padding: 0; display: flex; gap: .4rem; flex-wrap: wrap; }
    .tags li { font-size: .8rem; text-transform: capitalize; padding: .15rem .6rem; border-radius: 999px; background: #ecfdf5; color: #065f46; }
    .empty { padding: 3rem; text-align: center; }
    .reset { font: inherit; background: none; border: 0; color: var(--primary); text-decoration: underline; cursor: pointer; }
  `,
})
export class MenuComponent {
  protected readonly categories = CATEGORIES;
  protected readonly diets = DIETS;
  protected readonly category = signal<Category | 'alle'>('alle');
  protected readonly selectedDiets = signal<Diet[]>([]);
  protected readonly dishes = computed(() => filterDishes(DISHES, { category: this.category(), diets: this.selectedDiets() }));

  protected toggleDiet(diet: Diet) {
    this.selectedDiets.update((list) => (list.includes(diet) ? list.filter((d) => d !== diet) : [...list, diet]));
  }

  protected reset() {
    this.category.set('alle');
    this.selectedDiets.set([]);
  }
}
