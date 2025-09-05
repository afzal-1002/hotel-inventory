import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCancelBookingComponent } from './list-cancel-booking.component';

describe('ListCancelBookingComponent', () => {
  let component: ListCancelBookingComponent;
  let fixture: ComponentFixture<ListCancelBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListCancelBookingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCancelBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
