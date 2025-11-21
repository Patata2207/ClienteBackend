import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private baseUrl = 'http://127.0.0.1:8000';
  private visitasPath = '/visitas';
  // Ajusta este endpoint si tu backend expone otro path para obtener token
  private tokenPath = '/api/token/';
  
  constructor(private http: HttpClient) { }

  public getVisitas(): Observable<any> {
    return this.http.get<any>(this.baseUrl + this.visitasPath);
  }

  /**
   * Solicita token JWT al backend. Ajusta `tokenPath` según tu API.
   * Guarda `access` en localStorage bajo la clave `auth_token`.
   */
  public login(username: string, password: string): Observable<any> {
    const url = this.baseUrl + this.tokenPath;
    return this.http.post<any>(url, { username, password }).pipe(
      tap(resp => {
        // Si el backend devuelve { access: '...', refresh: '...' }
        // se guarda access. Ajusta según tu respuesta.
        const token = resp?.access ?? resp?.token ?? resp?.access_token ?? null;
        if (token) {
          localStorage.setItem('auth_token', token);
        }
      })
    );
  }

  public logout(): void {
    localStorage.removeItem('auth_token');
  }

  public getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
