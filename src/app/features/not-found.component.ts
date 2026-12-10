import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container page-header" style="text-align:center">
      <p class="muted">404</p>
      <h1>Diese Seite gibt es nicht</h1>
      <p><a routerLink="/">Zur Startseite</a></p>
    </div>
  `,
})
export class NotFoundComponent {}
