import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: "./index-page.component.html",
  styleUrls: ["./index-page.component.less"],
  standalone: true,
})
export class IndexPageComponent {}
