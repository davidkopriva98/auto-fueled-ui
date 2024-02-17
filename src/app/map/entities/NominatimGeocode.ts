export interface NominatimGeocode {
	lat: string;
	lon: string;
	name: string;
	displayName: string;
	address: {
		country: string;
		countryCode: string;
	};
}
