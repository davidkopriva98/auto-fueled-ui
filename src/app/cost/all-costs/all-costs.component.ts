import {
	ChangeDetectionStrategy,
	Component,
	effect,
	ElementRef,
	inject,
	input,
	signal,
	viewChild,
	WritableSignal,
} from '@angular/core';
import { DeviceSizeService } from '../../services/device-size.service';
import { AllAppsComponent } from '../../components/all-apps/all-apps.component';
import { BottomAllAppsButtonComponent } from '../../components/bottom-all-apps-button/bottom-all-apps-button.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { MatDivider } from '@angular/material/divider';
import { MatDrawer, MatDrawerContainer, MatDrawerContent } from '@angular/material/sidenav';
import { MtxLoader } from '@ng-matero/extensions/loader';
import { NavBarComponent } from '../../components/nav-bar/nav-bar.component';
import { NgForOf, NgIf, NgOptimizedImage } from '@angular/common';
import { SkeletonVehicleCardComponent } from '../../components/skeleton-vehicle-card/skeleton-vehicle-card.component';
import { VehicleCardComponent } from '../../vehicle/components/vehicle-card/vehicle-card.component';
import { CostRestApiService } from '../services/cost-rest-api.service';
import { Cost } from '../entities/cost';
import { isChristmasTime } from '../../helpers/christmas-time';
import { ConsumptionCardComponent } from '../../fuel/components/consumption-card/consumption-card.component';
import { MatButton, MatFabButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { ITEMS_ANIMATION, LIST_ANIMATION } from '../../animations/list-items.animation';
import { Router } from '@angular/router';
import { CostCardComponent } from '../components/cost-card/cost-card.component';
import { RouteCacheService } from '../../services/route-cache.service';

@Component({
	selector: 'app-all-costs',
	standalone: true,
	imports: [
		AllAppsComponent,
		BottomAllAppsButtonComponent,
		FooterComponent,
		MatDivider,
		MatDrawer,
		MatDrawerContainer,
		MatDrawerContent,
		MtxLoader,
		NavBarComponent,
		NgForOf,
		NgIf,
		NgOptimizedImage,
		SkeletonVehicleCardComponent,
		VehicleCardComponent,
		ConsumptionCardComponent,
		MatButton,
		MatFabButton,
		MatIcon,
		MatIconButton,
		CostCardComponent,
	],
	animations: [LIST_ANIMATION(100), ITEMS_ANIMATION],
	templateUrl: './all-costs.component.html',
	styleUrl: './all-costs.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllCostsComponent {
	protected costs: WritableSignal<Cost[]> = signal([]);
	protected loading: WritableSignal<boolean> = signal(true);
	protected resetPage: WritableSignal<boolean> = signal(false);
	protected vehicleId = input.required<string>();
	protected skeletonCosts = new Array(20);
	protected deviceSize = inject(DeviceSizeService);
	protected readonly isChristmasTime = isChristmasTime;
	private scrollList = viewChild<ElementRef>('scrollList');
	private costApi = inject(CostRestApiService);
	private router = inject(Router);
	private routeCache = inject(RouteCacheService);
	private internalScrollPosition: number = 0;

	constructor() {
		effect(() => {
			this.costApi.getAllCosts(+this.vehicleId()).subscribe({
				next: (value) => {
					if (value.status === 204) {
						this.costs.set([]);
					} else {
						this.costs.set(value.body ?? []);
					}
					this.loading.set(false);
				},
			});
		});

		this.routeCache.attached.subscribe((values) => {
			if (values === 'Stroški - Autofueled') {
				this.resetPage.set(true);
				setTimeout(() => {
					this.resetPage.set(false);
					this.scrollTop(this.internalScrollPosition);
				});
			}
		});
	}

	protected scrollHappened(): void {
		this.internalScrollPosition = (this.scrollList()?.nativeElement as HTMLElement).scrollTop;
	}

	protected createNewCost(): void {
		void this.router.navigate(['vehicle', this.vehicleId(), 'cost', 'add']);
	}

	private scrollTop(scrollTo: number | undefined): void {
		setTimeout(() => {
			const wrapper = document.getElementById('scroll-list');
			if (wrapper != null) {
				wrapper.scroll({
					top: scrollTo ?? 0,
					left: 0,
					behavior: 'smooth',
				});
			}
		});
	}
}
