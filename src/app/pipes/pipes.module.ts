import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DateFnsPipe } from './date-fns.pipe';

@NgModule({
	declarations: [DateFnsPipe],
	exports: [DateFnsPipe],
	imports: [CommonModule],
})
export class PipesModule {}
