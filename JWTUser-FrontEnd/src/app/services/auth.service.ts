import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7033/api/User';

  constructor(private http: HttpClient) { }

  register(user: UserModel): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  login(user: UserModel): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, user);
  }

  authenticatedOnly(): Observable<any> {
    return this.http.get(`${this.apiUrl}`);
  }

  validateToken(): Observable<any> {
    const token = localStorage.getItem('token');

    if (!token) {
      return throwError(() => new Error('No token'));
    }
    console.log(token);
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get(`${this.apiUrl}/validateToken`, { headers });
  }
}