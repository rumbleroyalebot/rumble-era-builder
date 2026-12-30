import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { EraBuilderComponent } from "./era-builder.component";

describe("EraBuilderComponent", () => {
  let component: EraBuilderComponent;
  let fixture: ComponentFixture<EraBuilderComponent>;

  beforeEach(() => {
    localStorage.removeItem("eraAutoSave");
    TestBed.configureTestingModule({
      imports: [EraBuilderComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(EraBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
