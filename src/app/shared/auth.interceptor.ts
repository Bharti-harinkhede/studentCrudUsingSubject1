import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SppinerService } from './service/sppiner.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private _sppiner : SppinerService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._sppiner.setSppinerStaus(true)
    let modified = request.clone({
      setHeaders : {
        Auth : `Toke From LS`
      }
    })
    return next.handle(request)
     .pipe(
      finalize(()=> {
        this._sppiner.setSppinerStaus(false)
      })
    )
  }
}
