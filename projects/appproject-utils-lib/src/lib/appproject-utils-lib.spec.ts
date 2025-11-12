import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppprojectUtilsLib } from './appproject-utils-lib';

describe('AppprojectUtilsLib', () => {
  let component: AppprojectUtilsLib;
  let fixture: ComponentFixture<AppprojectUtilsLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppprojectUtilsLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppprojectUtilsLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
