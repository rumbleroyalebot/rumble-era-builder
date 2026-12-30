import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MainEraInfoComponent } from "./main-era-info.component";
import { IFormGroup, RxFormBuilder } from "@rxweb/reactive-form-validators";
import { EraMainForm } from "src/app/models/forms/era-main-form";

describe("MainEraInfoComponent", () => {
  let component: MainEraInfoComponent;
  let fixture: ComponentFixture<MainEraInfoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MainEraInfoComponent],
    });
    fixture = TestBed.createComponent(MainEraInfoComponent);
    component = fixture.componentInstance;
    component.formGroup = TestBed.inject(RxFormBuilder).formGroup(
      EraMainForm,
    ) as IFormGroup<EraMainForm>;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
