import { ComponentFixture, TestBed } from "@angular/core/testing";
import { IFormGroup, RxFormBuilder } from "@rxweb/reactive-form-validators";
import { MassEventForm } from "src/app/models/forms/mass-event-form";

import { MassEventBuilderSectionComponent } from "./mass-event-builder-section.component";

describe("MassEventBuilderSectionComponent", () => {
  let component: MassEventBuilderSectionComponent;
  let fixture: ComponentFixture<MassEventBuilderSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MassEventBuilderSectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MassEventBuilderSectionComponent);
    component = fixture.componentInstance;
    component.formGroup = TestBed.inject(RxFormBuilder).formGroup(
      MassEventForm,
    ) as IFormGroup<MassEventForm>;
    component.phraseForm = [];
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
