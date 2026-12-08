// auth.service.ts
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Token } from '@angular/compiler';

export interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://thebackend-kbpx.onrender.com/api/auth';
  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  login(credentials: { "username": string, "password": string }): Observable<any> {
    //const payload = {
     // "email": credentials.username,
     // "password": credentials.password
    //};
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    console.log("Login payload: %o", credentials);
    return this.http.post(`${this.apiUrl}/login`, credentials, {headers}).pipe(
      tap((response) => {
        const token = String(response)
         //Save token to sessionStorage when login succeeds
        sessionStorage.setItem('auth_token', token);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)){
      return sessionStorage.getItem('auth_token');
    }
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}