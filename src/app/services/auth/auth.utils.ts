import { AuthSuccess, AuthError, User } from './auth.interface';

export function createAuthSuccess(user: User): AuthSuccess {
  return { user };
}

export function createAuthError(message: string): AuthError {
  return { error: message };
}

export function isAuthError(response: AuthSuccess | AuthError): response is AuthError {
  return 'error' in response;
}

export function isAuthSuccess(response: AuthSuccess | AuthError): response is AuthSuccess {
  return 'user' in response;
}