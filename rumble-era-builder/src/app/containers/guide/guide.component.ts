import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: "app-guide",
  standalone: true,
  imports: [],
  templateUrl: "./guide.component.html",
  styleUrl: "./guide.component.less",
})
export class GuideComponent {}
