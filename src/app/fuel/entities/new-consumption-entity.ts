import { CreateConsumption } from '../../entities/create-consumption';
import { Stop } from '../../entities/stop';

export interface NewConsumptionEntity {
	consumptionDto: CreateConsumption;
	stopDto: Stop;
	danglingStopIds?: number[];
}
