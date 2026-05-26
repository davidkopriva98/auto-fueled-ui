import { HttpInterceptorFn } from '@angular/common/http';
import { timeout } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export const timeoutInterceptor: HttpInterceptorFn = (req, next) => {
	const customTimeout = req.headers.get('X-Timeout');
	const timeoutMs = customTimeout ? Number(customTimeout) : (environment.httpTimeoutMs ?? 15000);

	let clonedReq = req;
	if (customTimeout) {
		clonedReq = req.clone({ headers: req.headers.delete('X-Timeout') });
	}

	return next(clonedReq).pipe(timeout(timeoutMs));
};
