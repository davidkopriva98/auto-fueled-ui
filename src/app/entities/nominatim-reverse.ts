import { Country } from './country';

export interface NominatimReverse {
	lat: number;
	lon: number;
	address: Country;
}
