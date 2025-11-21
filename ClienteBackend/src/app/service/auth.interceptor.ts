import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * Interceptor que añade el header `Authorization: Bearer <token>`
 * a las peticiones salientes cuando existe un token en localStorage.
 */
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    try {
      const token = localStorage.getItem('auth_token');
      // Evitar añadir el header en la petición de login/token
      const isAuthRequest = /\/api\/token\/?$|\/auth\/login\/?$|\/token\/?$/i.test(req.url);
      if (token && !isAuthRequest) {
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${token}`,
          },
        });
        return next.handle(authReq);
      }
    } catch (e) {
      // Si por alguna razón falla el acceso a localStorage, seguir sin token
    }

    return next.handle(req);
  }
}
