import { Cost } from './cost';
import { FileName } from '../../files/entities/file-name';

export interface CostDetailsResponse {
	costEntity: Cost;
	costFiles?: FileName[];
}
