import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';

export class CacheRouteReuseStrategy implements RouteReuseStrategy {
	private routeStore = new Map<string, DetachedRouteHandle>();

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
		this.routeStore.set(route.routeConfig!.path!, handle);
	}

	/**
	 * Determines whether the given route should be attached to the Angular Router from cache.
	 */
	shouldAttach(route: ActivatedRouteSnapshot): boolean {
		const path = route.routeConfig?.path;
		return (
			path != undefined &&
			['add/full', 'add/partial', '/edit/stop/'].some((el) => path.includes(el)) &&
			!!this.routeStore.get(path)
		);
	}
	retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle {
		const path = route.routeConfig!.path!;
		return this.routeStore.get(path)!;
	}
	shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
		return future.routeConfig === curr.routeConfig;
	}
}
