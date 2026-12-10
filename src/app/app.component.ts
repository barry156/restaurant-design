import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#inhalt">Zum Inhalt springen</a>
    <app-header />
    <main id="inhalt" tabindex="-1"><router-outlet /></main>
    <app-footer />
  `,
})
export class AppComponent {}
