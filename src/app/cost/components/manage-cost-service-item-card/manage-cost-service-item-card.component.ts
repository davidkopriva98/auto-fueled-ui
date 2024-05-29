import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CostServiceItem } from '../../entities/cost-service-item';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
	selector: 'app-manage-cost-service-item-card',
	standalone: true,
	imports: [MatCard, MatFormField, MatInput, ReactiveFormsModule, MatError, MatIconButton, MatIcon],
	templateUrl: './manage-cost-service-item-card.component.html',
	styleUrl: './manage-cost-service-item-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManageCostServiceItemCardComponent {
	type = input<string | undefined>(undefined);
	costServiceItem = signal<CostServiceItem>({ type: '', name: '', quantity: 1 });

	updatedCostService = output<CostServiceItem>();
	delete = output();

	formGroup = new FormGroup({
		type: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl('', { nonNullable: true }),
		quantity: new FormControl(1, { nonNullable: true, validators: [Validators.required] }),
	});

	constructor() {
		this.formGroup.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
			this.costServiceItem.set(<CostServiceItem>{ ...value });
		});

		effect(() => {
			if (this.costServiceItem().type !== '' || this.costServiceItem().name !== '') {
				console.log('updating service item');
				this.updatedCostService.emit(this.costServiceItem());
			}
		});
	}
}
