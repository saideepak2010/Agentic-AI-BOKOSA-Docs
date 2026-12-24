import { HttpInterceptorFn } from "@angular/common/http";

export const correlationInterceptor: HttpInterceptorFn = (req, next) => {
  const corrId = crypto.randomUUID();
  return next(req.clone({ setHeaders: { "X-Correlation-Id": corrId } }));
};
