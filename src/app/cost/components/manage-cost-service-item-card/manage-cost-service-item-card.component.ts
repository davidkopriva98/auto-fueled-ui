import {
	ChangeDetectionStrategy,
	Component,
	DestroyRef,
	effect,
	EventEmitter,
	inject,
	input,
	output,
	signal,
} from '@angular/core';
import { MatCard } from '@angular/material/card';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CostServiceItem } from '../../entities/cost-service-item';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CommonServiceItemEnum } from '../../helpers/common-service-item.enum';
import { TranslateServiceItemTypePipe } from '../../pipes/translate-service-item-type.pipe';

@Component({
    selector: 'app-manage-cost-service-item-card',
    imports: [
        MatCard,
        MatFormField,
        MatInput,
        ReactiveFormsModule,
        MatError,
        MatIconButton,
        MatIcon,
        TranslateServiceItemTypePipe,
    ],
    templateUrl: './manage-cost-service-item-card.component.html',
    styleUrl: './manage-cost-service-item-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ManageCostServiceItemCardComponent {
	type = input<string | undefined>(undefined);
	sendCostServiceItem = input.required<EventEmitter<unknown>>();
	existingCostServiceItem = input<CostServiceItem | undefined>(undefined);
	predefinedType = signal(false);
	costServiceItem = signal<CostServiceItem>({ type: '', name: '', quantity: 1 });

	costService = output<CostServiceItem>();
	delete = output();

	formGroup = new FormGroup({
		type: new FormControl(this.type() ?? '', { nonNullable: true, validators: [Validators.required] }),
		name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
		description: new FormControl('', { nonNullable: true }),
		quantity: new FormControl(1, { nonNullable: true, validators: [Validators.required] }),
	});

	private typeChecked = false;
	private destroy = inject(DestroyRef);

	constructor() {
		this.formGroup.valueChanges.pipe(takeUntilDestroyed()).subscribe((value) => {
			this.costServiceItem.set(<CostServiceItem>{ ...value });
		});

		effect(() => {
			if (this.existingCostServiceItem()) {
				this.formGroup.setValue({
					type: this.existingCostServiceItem()!.type!,
					name: this.existingCostServiceItem()!.name!,
					quantity: this.existingCostServiceItem()!.quantity!,
					description: this.existingCostServiceItem()!.description ?? '',
				});
			}
		});

		effect(() => {
			this.sendCostServiceItem()
				.pipe(takeUntilDestroyed(this.destroy))
				.subscribe(() => {
					if (this.type()) {
						this.costServiceItem.update((existing) => {
							existing.type = this.type();
							return existing;
						});
					}
					this.costService.emit(this.costServiceItem());
				});
		});

		effect(
			() => {
				console.debug(`Type changed ${this.type()}`);
				if (!this.typeChecked) {
					this.predefinedType.set(this.convertToCommonServiceItemType(this.type()) != undefined);
					this.typeChecked = true;
				}
			},
			{ allowSignalWrites: true },
		);

		/*effect(() => {
			if (this.costServiceItem().type !== '' || this.costServiceItem().name !== '') {
				console.log('updating service item', this.costServiceItem());
				this.updatedCostService.emit(this.costServiceItem());
			}
		});*/
	}

	private convertToCommonServiceItemType(value?: string): CommonServiceItemEnum | undefined {
		if (value === undefined) {
			return undefined;
		}
		if (Object.values(CommonServiceItemEnum).includes(value as CommonServiceItemEnum)) {
			return value as CommonServiceItemEnum;
		} else {
			return undefined;
		}
	}
}
