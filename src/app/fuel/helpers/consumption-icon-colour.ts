import { Consumption } from '../../entities/consumption';
import { Severity } from '../../entities/severity';

export class ConsumptionIconColour {
	public static getColour(severity?: Severity[], consumption?: Consumption, prevConsumption?: number) {
		if (severity && severity.length > 0) {
			const correctSeverity = severity.find((value) => {
				const newMin = value.min ?? Number.MIN_VALUE;
				const newMax = value.max ?? Number.MAX_VALUE;
				return consumption!.consumption! >= newMin && consumption!.consumption! < newMax;
			});

			if (correctSeverity) {
				return correctSeverity.hex;
			} else {
				return '#000';
			}
		} else {
			if (prevConsumption !== null && consumption && consumption.consumption === prevConsumption) {
				return '#ffecb5';
			} else if (prevConsumption !== null && consumption && consumption.consumption! > prevConsumption!) {
				return 'indianred';
			} else if (prevConsumption !== null && consumption && consumption.consumption! < prevConsumption!) {
				return 'lightgreen';
			}
			return '#000';
		}
	}
}
