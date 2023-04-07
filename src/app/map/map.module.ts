import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { AllStopsMapComponent } from './all-stops-map/all-stops-map.component';
import { MapRoutingModule } from './map-routing.module';
import { ComponentsModule } from '../components/components.module';
import { MtxLoaderModule } from '@ng-matero/extensions/loader';

@NgModule({
	declarations: [AllStopsMapComponent],
	imports: [CommonModule, MapRoutingModule, ComponentsModule, MtxLoaderModule, NgOptimizedImage],
})
export class MapModule {}
