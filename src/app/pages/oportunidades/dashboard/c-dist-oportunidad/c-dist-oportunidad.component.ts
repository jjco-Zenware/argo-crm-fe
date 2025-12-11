import {
    Component,
    Input,
    OnDestroy,
    OnInit,
    SimpleChanges,
    ViewChild,
} from '@angular/core';
import { UIChart } from 'primeng/chart';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { Customer, Users } from '@interfaces';
import { MessageService } from 'primeng/api';
import { KanbanService } from '../../kanban/service/kanban.service';
import { constantesLocalStorage, mensajesQuestion } from '@constantes';
import { OportunidadService } from '../../listaoportunidades/service/oportunidad.service';
import { DialogService } from 'primeng/dynamicdialog';
import { CPorcentajeOpoComponent } from '../c-porcentajeopor/c-porecentajeopo.component';

@Component({
    selector: 'app-c-dist-oportunidad',
    templateUrl: './c-dist-oportunidad.component.html',
    styleUrls: ['./c-dist-oportunidad.component.scss'],
})
export class CDistOportunidadComponent implements OnInit, OnDestroy {
    @Input() IA_data: any;
    @Input() IS_codigo!: number;
    @ViewChild('doughnut') doughnutViewChild!: UIChart;
    $listSubcription: Subscription[] = [];
    doughnutData: any;
    doughnutOptions: any;
    totalCloWon!: number;
    totalCloLos!: number;
    totalCloLed!: number;
    totalCloPip!: number;
    totalCloUps!: number;
    totalCloStr!: number;
    totalCloCom!: number;
    chartOptionsData: number[] = [];
    chartOptionsLabel: string[] = [];
    customers!: Customer[];
    Usuarios: Users[] = [];
    idcomercial!: number;
    Usuario!: Users;
    verVendedor: boolean = false;
    verCliente: boolean = false;
    verProducto: boolean = false;
    verSemiFull: boolean = false;
    tipoChart: string = '';
    chartOptionscolor: string[] = [];
    totales: number = 0;
     blockedDocument: boolean = false;
    mensajeSpinner: string = "Cargando...!";

    constructor(
        private serviceDashboard: DashboardService,
        private messageService: MessageService,
        private kanbanService: KanbanService,
        private oportunidadService: OportunidadService,
        public dialogService: DialogService  
    ) {}

    ngOnInit(): void {
        this.listaUsuarios();
        this.verCodigo();
    }

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }


    verCodigo() {
        switch (this.IS_codigo) {
            case 0:
                this.verVendedor = false;
                this.verCliente = false;
                this.verProducto = false;
                this.tipoChart = 'doughnut';
                this.verSemiFull = true;
                break;
            case 1:
                this.verVendedor = true;
                this.verCliente = false;
                this.verProducto = false;
                this.tipoChart = 'pie';
                this.verSemiFull = false;
                break;
            case 2:
                this.verVendedor = false;
                this.verCliente = true;
                this.verProducto = false;
                this.tipoChart = 'doughnut';
                this.verSemiFull = false;
                break;
            // case 3:
            //     this.verVendedor = false;
            //     this.verCliente = false;
            //     this.verProducto = true;
            //     this.tipoChart = "doughnut";
            //     this.verSemiFull = false;
            // break;
        }
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['IA_data']) {
            switch (this.IS_codigo) {
                case 0:
                    this.getDataFunnel(this.IA_data);
                    break;
                case 1:
                    this.getDataFunnel1(this.IA_data);
                    break;
                case 2:
                    this.getDataFunnel2(this.IA_data);
                    break;
            }
        }
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    changeDoughnutDataView() {
        if (this.doughnutViewChild.chart.options.circumference === 180) {
            this.doughnutViewChild.chart.options.circumference = 360;
            this.doughnutViewChild.chart.options.rotation = -45;
        } else {
            this.doughnutViewChild.chart.options.circumference = 180;
            this.doughnutViewChild.chart.options.rotation = -90;
        }

        this.doughnutViewChild.chart.update();
    }

    cargarDataChart(data: any) {
        //console.log('cargarDataChart', data);
        this.totalCloWon = 0;
        this.totalCloLos = 0;
        this.totalCloLed = 0;
        this.totalCloPip = 0;
        this.totalCloUps = 0;
        this.totalCloStr = 0;
        this.totalCloCom = 0;
        this.totales = data.reduce((acc: any, item: any) => acc + item.y, 0);
        this.chartOptionsLabel = [];
        this.chartOptionsData = [];
        this.chartOptionscolor = [];
        data.forEach((item: any) => {
            this.chartOptionsLabel.push(item.name);
            this.chartOptionsData.push(item.y);
            this.chartOptionscolor.push(item.name);
            if (this.IS_codigo === 0) {
                if (item.name === 'LEAD ') {
                    this.totalCloLed = item.y;
                }
                if (item.name === 'PIPELINE') {
                    this.totalCloPip = item.y;
                }
                if (item.name === 'UPSIDE') {
                    this.totalCloUps = item.y;
                }
                if (item.name === 'STRONG') {
                    this.totalCloStr = item.y;
                }
                if (item.name === 'COMMIT') {
                    this.totalCloCom = item.y;
                }
                if (item.name === 'LOST') {
                    this.totalCloLos = item.y;
                }
                if (item.name === 'WON') {
                    this.totalCloWon = item.y;
                }
            }
        });
        this.doughnutChartInit();
    }

    doughnutChartInit() {
        this.doughnutData = this.getDoughnutData();
        this.doughnutOptions = this.getDoughnutOptions();
    }

    getDoughnutData() {
        const { lead, pipeline, upside, strong, commit, won, lost } =
            this.getColors();
        const borderColor =
            getComputedStyle(document.body).getPropertyValue(
                '--surface-border'
            ) || 'rgba(160, 167, 181, .3)';

        //this.chartOptionscolor = this.getColors();
        //console.log('this.this.chartOptionscolor', this.chartOptionscolor);

        return {
            labels: this.chartOptionsLabel,
            datasets: [
                {
                    data: this.chartOptionsData,
                    backgroundColor: [
                        lead,
                        pipeline,
                        upside,
                        strong,
                        commit,
                        won,
                        lost,
                    ],
                    borderColor,
                },
            ],
        };
    }

    getDoughnutOptions() {
        const textColor =
            getComputedStyle(document.body).getPropertyValue('--text-color') ||
            'rgba(0, 0, 0, 0.87)';
        const fontFamily = getComputedStyle(document.body).getPropertyValue(
            '--font-family'
        );
        return {
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        fontFamily,
                        color: textColor,
                    },
                },
            },
            circumference: 360,
            rotation: -45,
            animation: {
                animateScale: true,
                animateRotate: true,
            },
        };
    }

    getColors() {
        return {
            lead: '#B39DDB',
            pipeline: '#673AB7',
            upside: '#27ECCB',
            strong: '#607D8B',
            commit: '#FF9800',
            won: '#1BA436',
            lost: '#F32905',
        };
    }

    listaUsuarios() {
        this.kanbanService.listarUsuarios().subscribe({
            next: (rpta: any) => {
                //console.info('next : ', rpta);
                this.Usuarios = rpta;
                this.Usuarios.unshift(
                    (this.Usuario = {
                        idusuario: 0,
                        name: 'TODOS',
                    })
                );
            },
            error: (err) => {
                console.info('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: mensajesQuestion.msgErrorGenerico,
                });
            },
            complete: () => {},
        });
    }

    getDataFunnel(datos: any) {
        datos.tipo = 2;
        console.log('getDataFunnel', datos);
        const obtenerFunnel = this.serviceDashboard
            .obtenerFunnel(datos)
            .subscribe({
                next: (rpta: any) => {
                    console.log('getDataFunnel', rpta[0].data[0]);
                    this.cargarDataChart(rpta[0].data[0].dataPoints);
                },
                error: (err) => {
                    console.error('error : ', err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico,
                    });
                },
                complete: () => {},
            });
    }

    getDataFunnel1(datos: any) {
        datos.tipo = 2;
        const obtenerFunnel = this.serviceDashboard
            .obtenerFunnel1(datos)
            .subscribe({
                next: (rpta: any) => {
                    //console.log('getDataFunnel1', rpta[0].data[0]);
                    this.cargarDataChart(rpta[0].data[0].dataPoints);
                },
                error: (err) => {
                    console.error('error : ', err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico,
                    });
                },
                complete: () => {},
            });
    }

    getDataFunnel2(datos: any) {
        datos.tipo = 2;
        const obtenerFunnel = this.serviceDashboard
            .obtenerFunnel2(datos)
            .subscribe({
                next: (rpta: any) => {
                    //console.log('getDataFunnel2', rpta[0]);
                    this.cargarDataChart(rpta[0].data[0].dataPoints);
                },
                error: (err) => {
                    console.error('error : ', err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico,
                    });
                },
                complete: () => {},
            });
    }

    mostrarDetalle(valor: number) {
        console.log('mostrarDetalle...', valor);
        console.log('IA_data...', this.IA_data);

        const objeto = {
          ...this.IA_data,
            idlista: valor,
        };
        this.cargarOportunidades(objeto);
    }

    cargarOportunidades(datos:any){
this.setSpinner(true);
this.mensajeSpinner = "Cargando...";
      
    const $listarOportunidad = this.oportunidadService.oportunidadesporEstado(datos)
    .subscribe({
        next: (rpta:any) => {
            console.log('Porcenta de participación de Oportunidad por Estado:', rpta);
            if (rpta.length === 0) {
              this.setSpinner(false);
              this.messageService.add({
                  severity: 'info',
                  summary: 'Aviso...!',
                  detail: 'No existen registros...',
              });
              return;              
            }

            const total = rpta.reduce((acc: number, x: any) => acc + x.monto, 0);
            //  Agregar porcentaje a cada item
            const resultado = rpta.map((x: { monto: number; }) => ({
              ...x,
              porcentaje_est: total === 0 ? 0 : +( (x.monto / total) * 100 ).toFixed(2)
            }));

           console.log(resultado);

           const refItemx = this.dialogService.open(CPorcentajeOpoComponent, {
            data: resultado,
            header: "Oportunidades por Estado y Participación (%) - " + resultado[0].nomlista,
            closeOnEscape: false,
            styleClass: 'testDialog',
            width: '50%'
          });
          this.setSpinner(false);

        },
        error:(err)=>{
          this.setSpinner(false);
            console.error('error : ',err)
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico
            })
        },
        complete:() => {
            }
    });
    this.$listSubcription.push($listarOportunidad);
}
}
