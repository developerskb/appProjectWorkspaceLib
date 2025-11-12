import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppprojectControlsLib } from './appproject-controls-lib';

describe('AppprojectControlsLib', () => {
  let component: AppprojectControlsLib;
  let fixture: ComponentFixture<AppprojectControlsLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppprojectControlsLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppprojectControlsLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
