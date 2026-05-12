import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.css',
})
export class StatusBadgeComponent implements ICellRendererAngularComp {
  active = signal(false);

  agInit(params: ICellRendererParams): void {
    this.active.set(params.value as boolean);
  }

  refresh(params: ICellRendererParams): boolean {
    this.active.set(params.value as boolean);
    return true;
  }
}
