import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-display',
  standalone: true,
  templateUrl: './error-display.html',
  styleUrl: './error-display.css',
})
export class ErrorDisplayComponent {
  message = input.required<string>();
}
