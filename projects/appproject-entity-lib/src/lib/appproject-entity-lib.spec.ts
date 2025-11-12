import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppprojectEntityLib } from './appproject-entity-lib';

describe('AppprojectEntityLib', () => {
  let component: AppprojectEntityLib;
  let fixture: ComponentFixture<AppprojectEntityLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppprojectEntityLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppprojectEntityLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
