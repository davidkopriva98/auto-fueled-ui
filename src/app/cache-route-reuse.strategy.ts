import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { ComponentRef, inject } from '@angular/core';
import { RouteCacheService } from './services/route-cache.service';

export class CacheRouteReuseStrategy implements RouteReuseStrategy {
	private routeStore = new Map<string, DetachedRouteHandle>();
	private routeCache = inject(RouteCacheService);

	/**
	 * Determines whether the given route should be detached from the Angular Router.
	 * If current route has cache: true in data, then it will detach.
	 */
	shouldDetach(route: ActivatedRouteSnapshot): boolean {
		return route.data['cache'];
	}

	/**
	 * Store current route if shouldDetach returns true
	 */
	store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
		this.routeStore.set(this.getKey(route), handle);
	}

	/**
	 * Determines whether the given route should be attached to the Angular Router from cache.
	 */
	shouldAttach(route: ActivatedRouteSnapshot): boolean {
		const path = route.routeConfig?.path;
		return path != undefined && route.data['cache'] && !!this.routeStore.get(this.getKey(route));
	}

	retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle {
		this.routeCache.attached.emit(route.title);
		return this.routeStore.get(this.getKey(route))!;
	}

	shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
		const currRoute = this.getChild(curr);
		if (currRoute.routeConfig && currRoute.data['resetCache']) {
			const resetCacheEnd: string[] = currRoute.data['resetCache'];

			Array.from(this.routeStore.keys())
				.filter((key) => resetCacheEnd.some((value) => key.endsWith(value)))
				.forEach((key) => {
					const detachedRouteHandle = this.routeStore.get(key)!;
					// @ts-ignore
					const componentRef: ComponentRef<unknown> = detachedRouteHandle['componentRef'];
					if (componentRef) {
						componentRef.destroy();
					}
					this.routeStore.delete(key);
				});
		}
		return future.routeConfig === curr.routeConfig;
	}

	private getChild(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
		return route.firstChild ? this.getChild(route.firstChild) : route;
	}

	private getKey(route: ActivatedRouteSnapshot): string {
		return `${route.paramMap.get('vehicleId') ?? '-1'}-${route.title}`;
	}
}
