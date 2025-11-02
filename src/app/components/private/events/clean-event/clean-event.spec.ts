import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleanEvent } from './clean-event';

describe('CleanEvent', () => {
  let component: CleanEvent;
  let fixture: ComponentFixture<CleanEvent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CleanEvent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleanEvent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
