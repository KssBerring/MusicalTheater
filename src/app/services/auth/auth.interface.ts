export interface User {
  id: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthSuccess {
  user: User;
}

export interface AuthError {
  error: string;
}

export type AuthResponse = AuthSuccess | AuthError;