import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { validateEmail, validatePassword, validatePasswordMatch } from '../../utils/validation';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  isValid(): boolean {
    return (
      validateEmail(this.email) &&
      validatePassword(this.password) &&
      validatePasswordMatch(this.password, this.confirmPassword)
    );
  }

  onSubmit() {
    if (!this.isValid()) {
      this.error = 'Пожалуйста, проверьте введенные данные.';
      return;
    }
  
    this.authService.register(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.error = err.message || 'Регистрация не удалась';
      }
    });
  }
}