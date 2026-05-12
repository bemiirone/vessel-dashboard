import * as Highcharts from 'highcharts';

export const BASE_CHART_OPTIONS: Highcharts.Options = {
  chart: {
    type: 'line',
    backgroundColor: '#1e2130',
    style: { fontFamily: 'Inter, system-ui, sans-serif' },
    animation: false,
  },
  title: { text: undefined },
  credits: { enabled: false },
  xAxis: {
    type: 'datetime',
    dateTimeLabelFormats: { day: '%e %b', month: '%b %Y' },
    labels: { style: { color: '#8b91a8' } },
    lineColor: '#2e3348',
    tickColor: '#2e3348',
    gridLineColor: '#2e3348',
    crosshair: { color: '#4f8ef7', dashStyle: 'Dash' },
  },
  yAxis: {
    title: { text: 'Emissions (t)', style: { color: '#8b91a8' } },
    labels: { style: { color: '#8b91a8' } },
    gridLineColor: '#2e3348',
  },
  legend: {
    enabled: true,
    itemStyle: { color: '#e8eaf0', fontWeight: 'normal', fontSize: '13px' },
    itemHoverStyle: { color: '#ffffff' },
    backgroundColor: 'transparent',
  },
  tooltip: {
    shared: true,
    backgroundColor: '#252a3a',
    borderColor: '#2e3348',
    style: { color: '#e8eaf0', fontSize: '13px' },
    xDateFormat: '%e %b %Y',
  },
  plotOptions: {
    line: {
      marker: { enabled: false },
      lineWidth: 2,
    },
  },
};
