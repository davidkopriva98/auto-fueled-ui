import { Injectable } from '@angular/core';
import { PageProperties } from '../entities/page-properties';

@Injectable({
	providedIn: 'root',
})
export class CachePropertiesService {
	properties = new Map<string, PageProperties>();
}
