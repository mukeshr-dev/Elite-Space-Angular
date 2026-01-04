import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicePairComponent } from './service-pair.component';

describe('ServicePairComponent', () => {
  let component: ServicePairComponent;
  let fixture: ComponentFixture<ServicePairComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicePairComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicePairComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
