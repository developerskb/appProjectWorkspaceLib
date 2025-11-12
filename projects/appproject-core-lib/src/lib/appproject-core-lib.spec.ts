import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppprojectCoreLib } from './appproject-core-lib';

describe('AppprojectCoreLib', () => {
  let component: AppprojectCoreLib;
  let fixture: ComponentFixture<AppprojectCoreLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppprojectCoreLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppprojectCoreLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
