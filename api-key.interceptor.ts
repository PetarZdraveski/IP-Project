import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const securedReq = req.clone({
      setHeaders: {
        'X-API-KEY': 'FITNESS_TRACKER_KEY'
      }
    });
    return next.handle(securedReq);
  }
}