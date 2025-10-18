import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="menu-page">
      <header class="header">
        <div class="header-container">
          <a routerLink="/" class="logo">Restaurant</a>
          <nav>
            <a routerLink="/">Home</a>
            <a routerLink="/about">Über uns</a>
            <a routerLink="/locations">Standorte</a>
            <a routerLink="/menu" class="active">Speisekarte</a>
            <a routerLink="/reservation">Reservierung</a>
          </nav>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="hero-content">
            <h1>Unsere Speisekarte</h1>
            <p>Entdecken Sie unsere kulinarischen Köstlichkeiten</p>
          </div>
        </section>

        <section class="menu-section">
          <div class="container">
            <div class="categories">
              <button
                class="category-btn"
                [class.active]="selectedCategory() === 'all'"
                (click)="filterByCategory('all')">
                Alle Gerichte
              </button>
              <button
                class="category-btn"
                [class.active]="selectedCategory() === 'vorspeisen'"
                (click)="filterByCategory('vorspeisen')">
                Vorspeisen
              </button>
              <button
                class="category-btn"
                [class.active]="selectedCategory() === 'hauptgerichte'"
                (click)="filterByCategory('hauptgerichte')">
                Hauptgerichte
              </button>
              <button
                class="category-btn"
                [class.active]="selectedCategory() === 'desserts'"
                (click)="filterByCategory('desserts')">
                Desserts
              </button>
              <button
                class="category-btn"
                [class.active]="selectedCategory() === 'getranke'"
                (click)="filterByCategory('getranke')">
                Getränke
              </button>
            </div>

            <div class="dishes-grid">
              @for (dish of filteredDishes(); track dish.id) {
                <article class="dish-card">
                  <div class="dish-image">
                    <img [src]="dish.image" [alt]="dish.name">
                  </div>
                  <div class="dish-content">
                    <h3>{{ dish.name }}</h3>
                    <p>{{ dish.description }}</p>
                    <div class="dish-footer">
                      <span class="price">€{{ dish.price.toFixed(2) }}</span>
                      <button class="btn-add">Hinzufügen</button>
                    </div>
                  </div>
                </article>
              }
            </div>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="container">
          <p>&copy; 2025 Restaurant. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .menu-page {
      min-height: 100vh;
      background: var(--background-color);
    }

    .header {
      background: white;
      border-bottom: 1px solid #e5e7eb;
      padding: 1rem 0;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    [data-theme="dark"] .header {
      background: #1f2937;
      border-color: #374151;
    }

    .header-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
      text-decoration: none;
    }

    nav {
      display: flex;
      gap: 2rem;
    }

    nav a {
      text-decoration: none;
      color: var(--text-primary);
      font-weight: 500;
      transition: color 0.3s;
      padding: 0.5rem 0;
      border-bottom: 2px solid transparent;
    }

    nav a:hover, nav a.active {
      color: var(--primary-color);
      border-bottom-color: var(--primary-color);
    }

    .hero {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      padding: 4rem 2rem;
      text-align: center;
    }

    .hero-content h1 {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 1rem;
    }

    .hero-content p {
      font-size: 1.25rem;
      opacity: 0.95;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .menu-section {
      padding: 4rem 0;
    }

    .categories {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .category-btn {
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      border: 2px solid var(--border-color);
      background: transparent;
      color: var(--text-primary);
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .category-btn:hover, .category-btn.active {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: white;
    }

    .dishes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
    }

    .dish-card {
      background: var(--surface-color);
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--border-color);
      transition: transform 0.3s;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .dish-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    }

    .dish-image {
      width: 100%;
      height: 240px;
      overflow: hidden;
      flex-shrink: 0;
    }

    .dish-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }

    .dish-card:hover .dish-image img {
      transform: scale(1.05);
    }

    .dish-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    .dish-content h3 {
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
      color: var(--text-primary);
    }

    .dish-content p {
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 1.25rem;
      flex-grow: 1;
    }

    .dish-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }

    .btn-add {
      padding: 0.625rem 1.5rem;
      border-radius: 8px;
      border: none;
      background: var(--primary-color);
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-add:hover {
      background: var(--primary-hover);
      transform: translateY(-1px);
    }

    .footer {
      background: var(--surface-color);
      border-top: 1px solid var(--border-color);
      padding: 3rem 0;
      text-align: center;
      color: var(--text-secondary);
      margin-top: 4rem;
    }

    @media (max-width: 768px) {
      .hero-content h1 {
        font-size: 2rem;
      }

      nav {
        gap: 1rem;
        font-size: 0.9rem;
      }

      .dishes-grid {
        grid-template-columns: 1fr;
      }

      .categories {
        gap: 0.5rem;
      }

      .category-btn {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
      }
    }
  `]
})
export class MenuComponent {
  selectedCategory = signal<string>('all');

  allDishes: Dish[] = [
    {
      id: 1,
      name: 'Truffle Burrata',
      description: 'Cremiger Burrata-Käse mit schwarzem Trüffel, Heirloom-Tomaten und frischem Basilikum',
      price: 14.50,
      image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'vorspeisen'
    },
    {
      id: 2,
      name: 'Caesar Salat',
      description: 'Klassischer Caesar mit Römersalat, Parmesan, Croutons und hausgemachtem Dressing',
      price: 12.00,
      image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'vorspeisen'
    },
    {
      id: 3,
      name: 'Tomaten Bruschetta',
      description: 'Geröstetes Brot mit frischen Tomaten, Knoblauch, Basilikum und Olivenöl',
      price: 9.50,
      image: 'https://images.pexels.com/photos/1116558/pexels-photo-1116558.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'vorspeisen'
    },
    {
      id: 4,
      name: 'Pan-Seared Sea Bass',
      description: 'Wilder Wolfsbarsch mit Safran-Risotto, saisonalem Gemüse und Zitronen-Butter-Sauce',
      price: 28.00,
      image: 'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'hauptgerichte'
    },
    {
      id: 5,
      name: 'Gegrilltes Ribeye',
      description: 'Premium-Ribeye-Steak mit Rosmarin-Kartoffeln und gegrilltem Gemüse',
      price: 32.00,
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'hauptgerichte'
    },
    {
      id: 6,
      name: 'Lachs mit Spargel',
      description: 'Gegrillter Lachs mit grünem Spargel, Hollandaise und Kartoffelgratin',
      price: 26.50,
      image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'hauptgerichte'
    },
    {
      id: 7,
      name: 'Dark Chocolate Fondant',
      description: 'Reichhaltiger Schokoladen-Fondant mit flüssigem Kern, Vanilleeis und Himbeer-Coulis',
      price: 9.50,
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'desserts'
    },
    {
      id: 8,
      name: 'Tiramisu',
      description: 'Klassisches italienisches Dessert mit Mascarpone, Kaffee und Kakao',
      price: 8.50,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'desserts'
    },
    {
      id: 9,
      name: 'Crème Brûlée',
      description: 'Vanille-Pudding mit karamellisierter Zuckerkruste',
      price: 8.00,
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'desserts'
    },
    {
      id: 10,
      name: 'Rotwein Auswahl',
      description: 'Feine Auswahl an internationalen Rotweinen',
      price: 6.50,
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'getranke'
    },
    {
      id: 11,
      name: 'Craft Beer',
      description: 'Lokale und internationale Craft-Biere vom Fass',
      price: 5.50,
      image: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'getranke'
    },
    {
      id: 12,
      name: 'Frische Säfte',
      description: 'Frisch gepresste Säfte aus Bio-Früchten',
      price: 4.50,
      image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'getranke'
    }
  ];

  filteredDishes = signal<Dish[]>(this.allDishes);

  filterByCategory(category: string) {
    this.selectedCategory.set(category);

    if (category === 'all') {
      this.filteredDishes.set(this.allDishes);
    } else {
      this.filteredDishes.set(
        this.allDishes.filter(dish => dish.category === category)
      );
    }
  }
}
