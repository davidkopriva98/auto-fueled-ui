import { GhPoint } from './gh-point';
import { GhRouteDistances } from './gh-route-distances';

export interface GhRoute {
	id?: string;
	best: boolean;
	distances: GhRouteDistances;
	distance: number;
	points: GhPoint[];
}
