import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PhraseBuilderSectionComponent } from "./phrase-builder-section.component";
import { RxFormArray, RxFormBuilder } from "@rxweb/reactive-form-validators";
import { EraMainForm } from "src/app/models/forms/era-main-form";

describe("PhraseBuilderSectionComponent", () => {
  let component: PhraseBuilderSectionComponent;
  let fixture: ComponentFixture<PhraseBuilderSectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PhraseBuilderSectionComponent],
    });
    fixture = TestBed.createComponent(PhraseBuilderSectionComponent);
    component = fixture.componentInstance;
    component.phraseFormArray = TestBed.inject(RxFormBuilder).formGroup(EraMainForm).controls[
      "killPhrases"
    ] as unknown as RxFormArray;
    component.phraseForm = [];
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should show the first empty phrase without any interaction", async () => {
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll("input").length).toBe(1);
  });
});
