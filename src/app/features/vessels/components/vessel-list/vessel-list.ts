import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridOptions, ICellRendererParams } from 'ag-grid-community';
import { VesselsFacade } from '../../+state/vessels.facade';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { ErrorDisplayComponent } from '../../../../shared/components/error-display/error-display';
import { agGridDarkTheme } from '../../../../shared/utils/ag-grid-theme';

@Component({
  selector: 'app-vessel-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgGridAngular, AsyncPipe, LoadingSpinnerComponent, ErrorDisplayComponent],
  templateUrl: './vessel-list.html',
  styleUrl: './vessel-list.css',
})
export class VesselListComponent implements OnInit {
  readonly facade = inject(VesselsFacade);
  readonly theme = agGridDarkTheme;

  readonly columnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 90, sortable: true },
    { field: 'name', headerName: 'Name', flex: 1, sortable: true, filter: true },
    { field: 'mmsi', headerName: 'MMSI', width: 130, sortable: true },
    { field: 'imo', headerName: 'IMO', width: 110, sortable: true },
    { field: 'companyName', headerName: 'Company', flex: 1, sortable: true, filter: true },
    { field: 'vesselType', headerName: 'Type', width: 140, sortable: true, filter: true },
    {
      field: 'startDate',
      headerName: 'Start Date',
      width: 130,
      sortable: true,
      valueFormatter: (p) =>
        p.value ? new Date(p.value).toLocaleDateString('en-GB') : '',
    },
    {
      field: 'active',
      headerName: 'Status',
      width: 110,
      sortable: true,
      cellRenderer: (p: ICellRendererParams) => {
        const active = p.value as boolean;
        return `<span style="
          display:inline-block;
          padding:2px 8px;
          border-radius:12px;
          font-size:12px;
          font-weight:500;
          line-height:1.4;
          background:${active ? 'rgba(76,175,130,0.15)' : 'rgba(224,92,92,0.15)'};
          color:${active ? '#4caf82' : '#e05c5c'};
          border:1px solid ${active ? '#4caf82' : '#e05c5c'};
        ">${active ? 'Active' : 'Inactive'}</span>`;
      },
    },
  ];

  readonly gridOptions: GridOptions = {
    pagination: true,
    paginationPageSize: 20,
    paginationPageSizeSelector: [10, 20, 50],
    rowHeight: 45,
    defaultColDef: {
      resizable: true,
    },
    suppressCellFocus: true,
  };

  ngOnInit(): void {
    this.facade.loadVessels();
  }
}
