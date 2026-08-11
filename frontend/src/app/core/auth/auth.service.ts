import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';

const API_URL = `${environment.apiUrl}/auth`;
const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  readonly isAuthenticated = () => this.token() !== null;

  login(email: string, password: string) {
    return this.http.post<{ accessToken: string }>(`${API_URL}/login`, { email, password }).pipe(
      tap(({ accessToken }) => {
        localStorage.setItem(TOKEN_KEY, accessToken);
        this.token.set(accessToken);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.token.set(null);
    this.router.navigateByUrl('/login');
  }

  getToken(): string | null {
    return this.token();
  }
}
