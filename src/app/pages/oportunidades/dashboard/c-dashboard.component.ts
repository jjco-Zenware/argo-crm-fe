import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { mensajesQuestion, constantesLocalStorage } from '@constantes';
import { MessageService } from 'primeng/api';
import { PublicClientApplication } from '@azure/msal-browser';
import { ActivatedRoute } from '@angular/router';
import { Assignees, Integrante, Reunion } from '@interfaces';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { UIChart } from 'primeng/chart';


/*interface DataSetChart {
    name: string;
    data: string;
}*/

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})

export class CDashboardComponent implements OnInit {
    tareasDias:any;

    //chartOptions = {};

    //lstDataOportunidades!: DataSetChart [];
    /*chartOptionsData: number [] = [];
    chartOptionsLabel: string [] = [];*/

    /*dailyTasks: DailyTask[] = [];
    completeTask: number = 0;
    totalTask: number = 0;*/
    //modalvisible: boolean = false;
    //headerTitle: any;

    //assignees: Assignees[] = [];
    //filteredAssignees: Assignees[] = [];

    //horas: Hora[] = [];

    /*horaInicio!: string;
    horaFinal!: string;*/

    //horasFin: Hora[] = [];
    /*fechaIni: any;
    fechaFin: any;*/
    /*descripcion: string = " ";
    titulo: string = " ";
    values!: string[];
    registerForm:any= FormGroup;*/
    //formValue!: Reunion;
    //errorMensaje: string = "";
    //integrantes: Integrante[] = [];
    /*dailyReunion: Reunion[] = [];
    totalReunion: number = 0;*/

    nomUsuario!: string;

    /*ordersChart: any;
    ordersOptions: any;*/

    /*totalCloWon!: number;
    totalCloLos!: number;*/

    /*doughnutData: any;
    doughnutOptions: any;*/

    blockedDocument: boolean = false;
    mensajeSpinner: string = "Cargando...";

    /*setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }*/


    constructor(
        private route: ActivatedRoute,
        /*private messageService: MessageService,
        private serviceDashboard: DashboardService,
        private utilitariosService: UtilitariosService*/
    ) {

        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        this.route.data.subscribe((data) => {
            this.tareasDias = data['dataTareaDias']
            //this.getTareasDia(data['dataTareaDias'])
        });

        //this.getDataFunnel();
        //this.listarReunion();
        //this.orderGraphChartInit();

    }

    ngOnInit(): void {  }


    /*orderGraphChartInit() {
        this.ordersChart = {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'],
            datasets: [{
                label: 'New Orders',
                data: [31, 83, 69, 29, 62, 25, 59, 26, 46],
                borderColor: [
                    '#4DD0E1',
                ],
                backgroundColor: [
                    'rgba(77, 208, 225, 0.8)',
                ],
                borderWidth: 2,
                fill: true,
                tension: .4
            }, {
                label: 'Completed Orders',
                data: [67, 98, 27, 88, 38, 3, 22, 60, 56],
                borderColor: [
                    '#3F51B5',
                ],
                backgroundColor: [
                    'rgba(63, 81, 181, 0.8)',
                ],
                borderWidth: 2,
                fill: true,
                tension: .4
            }]
        };

        this.ordersOptions = this.getOrdersOptions();
    }

    getOrdersOptions() {
        const textColor = getComputedStyle(document.body).getPropertyValue('--text-color') || 'rgba(0, 0, 0, 0.87)';
        const gridLinesColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';
        const fontFamily = getComputedStyle(document.body).getPropertyValue('--font-family');
        return {
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        fontFamily,
                        color: textColor,
                    }
                }
            },
            responsive: true,
            scales: {
                y: {
                    ticks: {
                        fontFamily,
                        color: textColor
                    },
                    grid: {
                        color: gridLinesColor
                    }
                },
                x: {
                    ticks: {
                        fontFamily,
                        color: textColor
                    },
                    grid: {
                        color: gridLinesColor
                    }
                }
            }
        };

    }

    get f() { return this.registerForm.controls; }*/

}