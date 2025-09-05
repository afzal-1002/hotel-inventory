import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HttpinterceptsComponent } from './httpintercepts.component';

describe('HttpinterceptsComponent', () => {
  let component: HttpinterceptsComponent;
  let fixture: ComponentFixture<HttpinterceptsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpinterceptsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HttpinterceptsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
