import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <header>
     <nav>
      <a routerLink="/" class="logo">Боги музыки</a>
      <div class="nav-links">
        <a routerLink="/musicals">Мюзиклы</a>
        <a routerLink="/actors">Актёры</a>
        <ng-container *ngIf="authService.isAuthenticated$ | async; else loginButton">
          <button class="nav-link" (click)="logout()">Выйти</button>
        </ng-container>
        <ng-template #loginButton>
          <a routerLink="/login">Войти</a>
        </ng-template>
      </div>
      </nav>
    </header>
  `,
  styles: [`
    header {
      background: #1a1a1a;
      padding: 1rem;
    }
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
    }
    .logo {
      color: #fff;
      font-size: 1.5rem;
      text-decoration: none;
      font-weight: bold;
    }
    .nav-links a,
.nav-link {
  color: #fff;
  text-decoration: none;
  margin-left: 2rem;
  background: none; /* Убираем фон */
  border: none; /* Убираем границу */
  cursor: pointer; /* Указываем, что это кнопка */
  padding: 0; /* Убираем отступы */
}
    .auth-btn {
      background: #gold;
      color: #1a1a1a;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      border: none;
      cursor: pointer;
    }
  `]
})
export class HeaderComponent {
  constructor(public authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}