import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternForm } from './intern-form';

describe('InternForm', () => {
  let component: InternForm;
  let fixture: ComponentFixture<InternForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
