import { FileName } from '../../files/entities/file-name';
import { Cost } from './cost';

export interface CostDetailsResponse {
	costEntity: Cost;
	costFiles?: FileName[];
}
