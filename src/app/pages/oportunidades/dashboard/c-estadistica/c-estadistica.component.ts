import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-c-estadistica',
  templateUrl: './c-estadistica.component.html',
  styleUrls: ['./c-estadistica.component.scss']
})
export class CEstadisticaComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];

  listaEstadisticas: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.getData();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  getData() {
    this.listaEstadisticas.push(
      {
        titulo:'Metas',
        porcentaje: '40 %',
        total: '40 % de 2 000,000',
        colorfondo: 'bg-yellow-600',
        overviewChartData: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'],
          datasets: [
            {
              data: [50, 64, 32, 24, 18, 27, 20, 36, 30],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 225, 0.8)',
              ],
              borderWidth: 2,
              fill: true,
              tension: .4
            }
          ]
        },
        overviewChartOptions: {
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              display: false
            },
            x: {
              display: false
            }
          },
          tooltips: {
            enabled: false
          },
          elements: {
            point: {
              radius: 0
            }
          },
        }
      },
      {
        titulo:'Oportunidad',
        porcentaje: '1',
        total: '0 Close Won',
        colorfondo: 'bg-teal-500',
        overviewChartData: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'],
          datasets: [
            {
              data: [11, 30, 52, 35, 39, 20, 14, 18, 29],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 225, 0.8)',
              ],
              borderWidth: 2,
              fill: true,
              tension: .4
            }
          ]
        },
        overviewChartOptions: {
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              display: false
            },
            x: {
              display: false
            }
          },
          tooltips: {
            enabled: false
          },
          elements: {
            point: {
              radius: 0
            }
          },
        }
      },
      {
        titulo:'Tareas',
        porcentaje: '25',
        total: '12 Completadas',
        colorfondo: 'bg-pink-500',
        overviewChartData: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'],
          datasets: [
            {
              data: [20, 29, 39, 36, 45, 24, 28, 20, 15],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 225, 0.8)',
              ],
              borderWidth: 2,
              fill: true,
              tension: .4
            }
          ]
        },
        overviewChartOptions: {
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              display: false
            },
            x: {
              display: false
            }
          },
          tooltips: {
            enabled: false
          },
          elements: {
            point: {
              radius: 0
            }
          },
        }
      },
      {
        titulo:'Reuniones',
        porcentaje: '4',
        total: '2 Asistidas',
        colorfondo: 'bg-purple-400',
        overviewChartData: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'],
          datasets: [
            {
              data: [30, 39, 50, 21, 33, 18, 10, 24, 20],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 225, 0.8)',
              ],
              borderWidth: 2,
              fill: true,
              tension: .4
            }
          ]
        },
        overviewChartOptions: {
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              display: false
            },
            x: {
              display: false
            }
          },
          tooltips: {
            enabled: false
          },
          elements: {
            point: {
              radius: 0
            }
          },
        }
      }
    );
  }
}