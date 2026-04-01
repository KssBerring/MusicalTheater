import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { validateEmail } from '../../utils/validation';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  isValid(): boolean {
    return validateEmail(this.email) && this.password.length > 0;
  }

  onSubmit() {
    if (!this.isValid()) {
      this.error = 'Введите корректный email и пароль.';
      return;
    }

    this.authService.login(this.email, this.password).subscribe({
      next: (success) => {
        if (success) {
          this.router.navigate(['/']);
        } else {
          this.error = 'Неверный логин или пароль';
        }
      },
      error: () => {
        this.error = 'Произошла ошибка';
      }
    });
  }
}