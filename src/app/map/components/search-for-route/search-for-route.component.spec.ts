import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchForRouteComponent } from './search-for-route.component';

describe('SearchForRouteComponent', () => {
  let component: SearchForRouteComponent;
  let fixture: ComponentFixture<SearchForRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchForRouteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SearchForRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
