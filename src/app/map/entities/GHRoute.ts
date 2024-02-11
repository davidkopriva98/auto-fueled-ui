export interface Distance {
	value: number;
	first: number;
	last: number;
	length: number;
}

export interface RoadClass {
	value: string;
	first: number;
	last: number;
	length: number;
}

export interface MaxSpeed {
	value: number | null;
	first: number;
	last: number;
	length: number;
}

export interface Point {
	lat: number;
	lon: number;
}

export interface GHRouteBySpeed {
	speedLimit: number | null;
	distance: number;
	pointsIndex: number[];
	points?: Point[];
}

export interface GHRoute {
	best: boolean;
	distances: Distance[];
	roadClass: RoadClass[];
	maxSpeed: MaxSpeed[];
	motorwayPointsIndex: number[];
	motorwayDistance: number;
	distance: number;
	routeBySpeeds: GHRouteBySpeed[];
	points: Point[];
}
