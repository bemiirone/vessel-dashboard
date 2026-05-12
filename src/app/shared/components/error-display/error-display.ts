import { Component, input } from '@angular/core';

@Component({
  selector: 'app-error-display',
  standalone: true,
  template: `
    <div class="error-box" role="alert">
      <span class="error-icon">⚠</span>
      <span>{{ message() }}</span>
    </div>
  `,
  styles: [`
    .error-box {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 18px;
      background: color-mix(in srgb, var(--color-error) 12%, transparent);
      border: 1px solid var(--color-error);
      border-radius: var(--border-radius);
      color: var(--color-error);
      font-size: 14px;
    }
    .error-icon {
      font-size: 18px;
      line-height: 1;
    }
  `],
})
export class ErrorDisplayComponent {
  message = input.required<string>();
}
