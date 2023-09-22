import { Country } from './country';

export interface NominatimReverseAddress extends Country {
	city: string;
}
