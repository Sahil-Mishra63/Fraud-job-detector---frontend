
import { environment } from '../../../environments/environment';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export type UserRole = 'ADMIN' | 'JOB_SEEKER';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: AuthUser;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly tokenKey = 'safejob_token';
  private readonly userKey = 'safejob_user';

  private currentUserSubject = new BehaviorSubject<AuthUser | null>(
    this.getStoredUser()
  );

  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`,
      data
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  // Google Sign-In
  loginWithGoogleCode(code: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiUrl}/exchange`,
      { code }
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  private saveSession(response: AuthResponse): void {
    sessionStorage.setItem(this.tokenKey, response.token);

    sessionStorage.setItem(
      this.userKey,
      JSON.stringify(response.user)
    );

    this.currentUserSubject.next(response.user);
  }

  private getStoredUser(): AuthUser | null {
    try {
      const storedUser = sessionStorage.getItem(this.userKey);
      return storedUser ? JSON.parse(storedUser) as AuthUser : null;
    } catch {
      return null;
    }
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  hasRole(role: UserRole): boolean {
    return this.getCurrentUser()?.role === role;
  }

  getMe(): Observable<{ success: boolean; user: AuthUser }> {
    return this.http.get<{ success: boolean; user: AuthUser }>(
      `${this.apiUrl}/me`
    ).pipe(
      tap(response => {
        sessionStorage.setItem(
          this.userKey,
          JSON.stringify(response.user)
        );

        this.currentUserSubject.next(response.user);
      })
    );
  }

  logout(): void {
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
  }
}
