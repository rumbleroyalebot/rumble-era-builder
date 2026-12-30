import { ComponentFixture, TestBed } from "@angular/core/testing";
import { IFormGroup, RxFormBuilder } from "@rxweb/reactive-form-validators";
import { ItemForm } from "src/app/models/forms/item-form";

import { ItemBuilderSectionComponent } from "./item-builder-section.component";

describe("ItemBuilderSectionComponent", () => {
  let component: ItemBuilderSectionComponent;
  let fixture: ComponentFixture<ItemBuilderSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ItemBuilderSectionComponent],
    });
    fixture = TestBed.createComponent(ItemBuilderSectionComponent);
    component = fixture.componentInstance;
    component.formGroup = TestBed.inject(RxFormBuilder).formGroup(ItemForm) as IFormGroup<ItemForm>;
    component.killPhraseForm = [];
    component.obtainPhraseForm = [];
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
