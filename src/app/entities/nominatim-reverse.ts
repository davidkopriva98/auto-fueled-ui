import { NominatimReverseAddress } from './nominatim-reverse-address';

export interface NominatimReverse {
	lat: number;
	lon: number;
	name: string;
	address: NominatimReverseAddress;
}
