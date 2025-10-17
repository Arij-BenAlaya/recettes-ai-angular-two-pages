import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="container">
      <nav>
        <div style="font-weight:800">Recettes AI</div>
        <div style="display:flex; gap:10px">
          <a routerLink="/" class="link">Formulaire</a>
          <a routerLink="/results" class="link">Résultats</a>
        </div>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
