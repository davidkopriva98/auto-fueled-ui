export interface GHGeocode {
	point: {
		lat: number;
		lng: number;
	};
	extent: [number, number, number, number];
	name: string;
	country: string;
	city: string;
	street: string;
	postcode: string;
	osm_id: number;
	osm_type: string;
	housenumber: string;
	osm_value: string;
	house_number: string;
}
