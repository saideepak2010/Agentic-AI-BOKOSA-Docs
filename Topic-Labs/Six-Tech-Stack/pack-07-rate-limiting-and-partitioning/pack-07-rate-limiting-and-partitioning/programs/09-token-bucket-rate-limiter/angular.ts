import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { catchError, throwError } from "rxjs";

export const rateLimitInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 429) {
        const retryAfter = err.headers.get("Retry-After") ?? "5";
        console.warn(`Rate limited (429). Retry-After: ${retryAfter}s`);
      }
      return throwError(() => err);
    })
  );
