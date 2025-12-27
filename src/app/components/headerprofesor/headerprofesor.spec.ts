import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headerprofesor } from './headerprofesor';

describe('Headerprofesor', () => {
  let component: Headerprofesor;
  let fixture: ComponentFixture<Headerprofesor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headerprofesor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Headerprofesor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
