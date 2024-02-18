import { Country } from '../../entities/country';

export interface NominatimGeocode {
	lat: string;
	lon: string;
	name: string;
	displayName: string;
	address: Country;
}
