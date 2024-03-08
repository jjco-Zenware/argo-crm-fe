import { Component, OnDestroy, OnInit } from '@angular/core';
import { constantesLocalStorage } from '@constantes';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { SharedAppService } from '@sharedAppService';
import { dashboardIndicadores } from '@interfaces';

@Component({
  selector: 'app-c-estadistica',
  templateUrl: './c-estadistica.component.html',
  styleUrls: ['./c-estadistica.component.scss']
})
export class CEstadisticaComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];

  listaEstadisticas: any[] = [];
  listaEstadisticas2: any[] = [];
  meses: any[] = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'];


  constructor(
        private serviceDashboard: DashboardService,
        private serviceSharedApp: SharedAppService,
    ) { }

  ngOnInit(): void {
    //this.getData();
    this.traerDashboardIndicadores();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }



  getData() {
    this.listaEstadisticas.push(
      {
        id:1,
        titulo: '', //'Metas',
        porcentaje: '', //'40 %',
        total: '', //'40 % de 2 000,000',
        colorfondo: '', //'bg-yellow-600',
        icono: '', //'pi pi-dollar',
        overviewChartData: {
          labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'],
          datasets: [
            {
              //data: [2, 64, 32, 24, 18, 27, 100, 36, 30, 20, 80 ,30],
              data: [0,0,0,0,0,0,0,0,0,0,0,0],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 235, 0.8)',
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
        id:2,
        titulo:'', //'Oportunidad',
        porcentaje: '', //'1',
        total: '', //'0 Close Won',
        colorfondo: '', //'bg-teal-500',
        icono: '', //'pi pi-wrench',
        overviewChartData: {
          labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'],
          datasets: [
            {
              //data: [11, 30, 52, 35, 39, 20, 14, 18, 29, 10, 20, 80],
              data: [0,0,0,0,0,0,0,0,0,0,0,0],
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
        id:3,
        titulo:'', //'Tareas',
        porcentaje: '', //'25',
        total: '', //'12 Completas',
        colorfondo: '', //'bg-pink-500',
        icono: '', //'pi pi-check-square',
        overviewChartData: {
          labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'],
          datasets: [
            {
              //data: [20, 29, 39, 36, 45, 24, 28, 20, 15, 20, 70, 50],
              data: [0,0,0,0,0,0,0,0,0,0,0,0],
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
            enabled: true
          },
          elements: {
            point: {
              radius: 0
            }
          },
        }
      },
      {
        id:4,
        titulo:'', //'Reuniones',
        porcentaje: '', //'4',
        total: '', //'2 Asistidas',
        colorfondo: '', //'bg-purple-400',
        icono: '', //'pi pi-video',
        overviewChartData: {
          labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'],
          datasets: [
            {
              //data: [30, 39, 50, 21, 33, 18, 10, 24, 20, 30, 60, 50],
              data: [0,0,0,0,0,0,0,0,0,0,0,0],
              borderColor: [
                '#4DD0E1',
              ],
              backgroundColor: [
                'rgba(77, 208, 225, 0.8)',
              ],
              borderWidth: 2,
              fill: true,
              tension: .5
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

  traerDashboardIndicadores() {

    this.getData();

    const $listaIndicadores = this.serviceDashboard.TraerDashboardIndicadores(constantesLocalStorage.idusuario).subscribe({
      next: (rpta: any) => {
        console.log('TraerDashboardIndicadores...', rpta);
        this.listaEstadisticas2 = rpta;

        this.asignarChart();
      },
      error: (err) => {
        this.serviceSharedApp.messageToast();
      },
      complete: () => { },
    });
    this.$listSubcription.push($listaIndicadores)
  }

  asignarChart(){
    for (let i = 0; i < this.listaEstadisticas2.length; i++) {
        switch (i) {
            case 0:
                for (let x = 0; x < this.listaEstadisticas.length; x++) {
                    if (this.listaEstadisticas[x].id == 1) {
                        this.listaEstadisticas[x].titulo = this.listaEstadisticas2[i].titulo;
                        this.listaEstadisticas[x].colorfondo = this.listaEstadisticas2[i].colorfondo;
                        this.listaEstadisticas[x].porcentaje = this.listaEstadisticas2[i].porcentaje;
                        this.listaEstadisticas[x].total = this.listaEstadisticas2[i].total;
                        this.listaEstadisticas[x].icono = this.listaEstadisticas2[i].icono;
                    }
                }
            break;

            case 1:
                for (let x = 0; x < this.listaEstadisticas.length; x++) {
                    if (this.listaEstadisticas[x].id == 2) {
                        this.listaEstadisticas[x].titulo = this.listaEstadisticas2[i].titulo;
                        this.listaEstadisticas[x].colorfondo = this.listaEstadisticas2[i].colorfondo;
                        this.listaEstadisticas[x].porcentaje = this.listaEstadisticas2[i].porcentaje;
                        this.listaEstadisticas[x].total = this.listaEstadisticas2[i].total;
                        this.listaEstadisticas[x].icono = this.listaEstadisticas2[i].icono;
                    }
                }
            break;

            case 2:
                for (let x = 0; x < this.listaEstadisticas.length; x++) {
                    if (this.listaEstadisticas[x].id == 3) {
                        this.listaEstadisticas[x].titulo = this.listaEstadisticas2[i].titulo;
                        this.listaEstadisticas[x].colorfondo = this.listaEstadisticas2[i].colorfondo;
                        this.listaEstadisticas[x].porcentaje = this.listaEstadisticas2[i].porcentaje;
                        this.listaEstadisticas[x].total = this.listaEstadisticas2[i].total;
                        this.listaEstadisticas[x].icono = this.listaEstadisticas2[i].icono;
                    }
                }
            break;

            case 3:
                for (let x = 0; x < this.listaEstadisticas.length; x++) {
                    if (this.listaEstadisticas[x].id == 4) {
                        this.listaEstadisticas[x].titulo = this.listaEstadisticas2[i].titulo;
                        this.listaEstadisticas[x].colorfondo = this.listaEstadisticas2[i].colorfondo;
                        this.listaEstadisticas[x].porcentaje = this.listaEstadisticas2[i].porcentaje;
                        this.listaEstadisticas[x].total = this.listaEstadisticas2[i].total;
                        this.listaEstadisticas[x].icono = this.listaEstadisticas2[i].icono;
                    }
                }
            break;
        }
    }
  }
}


