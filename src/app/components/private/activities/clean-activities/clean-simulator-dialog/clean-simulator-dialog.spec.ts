import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleanSimulatorDialog } from './clean-simulator-dialog';

describe('CleanSimulatorDialog', () => {
  let component: CleanSimulatorDialog;
  let fixture: ComponentFixture<CleanSimulatorDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CleanSimulatorDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleanSimulatorDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
