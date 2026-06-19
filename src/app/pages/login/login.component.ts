import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';
  showError: boolean = false;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  onSubmit() {
    this.showError = false;
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const { email, password } = this.loginForm.value;

    // Simulamos un pequeño delay para mejor UX
    setTimeout(() => {
      if (this.authService.login(email, password)) {
        this.isLoading = false;
        this.router.navigate(['/home']);
      } else {
        this.isLoading = false;
        this.showError = true;
        this.errorMessage = '❌ Credenciales incorrectas. Verifica tu email y contraseña.';
        this.loginForm.reset();
      }
    }, 800);
  }

  // Para mostrar mensajes de error en el template
  getEmailErrorMessage(): string {
    if (this.email?.hasError('required')) {
      return '📧 El correo es obligatorio';
    }
    if (this.email?.hasError('email')) {
      return '📧 Formato de correo inválido';
    }
    return '';
  }

  getPasswordErrorMessage(): string {
    if (this.password?.hasError('required')) {
      return '🔒 La contraseña es obligatoria';
    }
    if (this.password?.hasError('minlength')) {
      return '🔒 La contraseña debe tener al menos 6 caracteres';
    }
    return '';
  }
}