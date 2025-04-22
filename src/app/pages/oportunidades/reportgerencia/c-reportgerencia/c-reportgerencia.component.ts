import { Component, OnInit } from '@angular/core';
import { constantesLocalStorage, globalVariable, mensajesQuestion } from '@constantes';
import { ActivatedRoute } from '@angular/router';
import { KanbanService } from '../../kanban/service/kanban.service';
import { MessageService } from 'primeng/api';
import { ListaKanbanService } from '../../../configuracion/kanbanestados/service/listakanban.service';
import { Subscription } from 'rxjs';
import { Users } from '@interfaces';
import { UtilitariosService } from 'src/app/services/utilitarios.service';

interface DailyTask {
    id: number;
    checked: boolean;
    label: string;
    description: string;
    avatar: string;
    borderColor: string
}

@Component({
    selector: 'app-c-reportgerencia',
    templateUrl: './c-reportgerencia.component.html',
    styleUrls: ['./c-reportgerencia.component.scss'],
})

export class CReportGerenciaComponent implements OnInit {


    //tareasDias:any;
    nomUsuario!: string;
    nomPerfil!: string;

    $listSubcription: Subscription[] = [];
    Vendedor: Users []=[];
    Usuario!: Users;
    Clientes: any;
    Proveedores: any;
    idcliente: number = 0;
    events: any;
    idestado: number = 0;
    idQ: number = 0;
    idvendedor: number = 0;
    Cliente: any;
    dataCT: any;
    idperfil: number = 0;
    annio!: Date;
    lstQ: any[]=[];
    tipoentidad:string="T";
    chartMonthlyData: any;
    chartMonthlyOptions: any;
    basicData: any;
    basicOptions: any;   
    chartMonthlyData2: any;
    chartMonthlyOptions2: any;
    doughnutData: any;
    doughnutOptions: any;
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    constructor(private route: ActivatedRoute,
        private messageService: MessageService,
        private listaKanbanService: ListaKanbanService,
        private kanbanService: KanbanService,
        private utilitariosService: UtilitariosService
        ) {

        console.log('constantesLocalStorage', constantesLocalStorage);

        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        this.nomPerfil = '@' + constantesLocalStorage.nomperfil;
        this.idperfil = constantesLocalStorage.idperfil;

    }


    ngOnInit(): void {
        this.setSpinner(true);
        this.mensajeSpinner = 'Cargando...!';

        this.annio = this.utilitariosService.obtenerFechaActual();

        this.listaClientes();
        this.listaVendedor();
        this.consultarData();
        this.monthlyChartInit(); 
        this.getListakanban() 
        this.chartInit();
        this.monthlyChartInit2(); 
        this.doughnutChartInit();
        this.setSpinner(false);

        this.lstQ = [
            { id: 0, desQ: 'TODOS' },
            { id: 1, desQ: 'Q1' },
            { id: 2, desQ: 'Q2' },
            { id: 3, desQ: 'Q3' },
            { id: 4, desQ: 'Q4' }
        ];
      }

      setSpinner(valor: boolean) {
        this.blockedDocument = valor;
      }

      doughnutChartInit() {
        this.doughnutData = this.getDoughnutData();
        this.doughnutOptions = this.getDoughnutOptions();
    }

      chartInit() {
        const { limeColor, amberColor, orangeColor, blueColor, lightblueColor,
            cyanColor, tealColor, greenColor, lightgreenColor } = this.getColors();

        this.basicData = {
            labels: ["January", "February", "March", "April", "May"],
            datasets: [
                {
                    label: "Mes Anterior",
                    data: [12, 30, 11, 33, 2],
                    fill: false,
                    borderColor: lightgreenColor,
                    tension: 0.5,
                },
                {
                    label: "Mes Actual",
                    data: [22, 16, 31, 11, 30],
                    fill: false,
                    borderColor: greenColor,
                    tension: 0.5,
                },
            ],
        };
        this.basicOptions = this.getBasicOptions();

    }

    getBasicOptions() {
        const textColor = getComputedStyle(document.body).getPropertyValue('--text-color')
        const surfaceLight = getComputedStyle(document.body).getPropertyValue('--surface-100')
        return {
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        boxWidth: 12,
                        boxHeight: 4,
                    },
                    position: "bottom",
                },
            },
            elements: { point: { radius: 0 } },
            scales: {
                x: {
                    ticks: {
                        color: textColor,
                    },
                    grid: {
                        color: surfaceLight,
                    },
                },
                y: {
                    ticks: {
                        color: textColor,
                        stepSize: 10,
                    },
                    grid: {
                        color: surfaceLight,
                    },
                },
            },
        }
    }

    listaVendedor() {
    this.kanbanService.listarUsuariosxPerfil(2).subscribe({
        next: (rpta: any) => {
        //console.info('next : ', rpta);
        this.Vendedor = rpta;
        this.Vendedor.unshift(this.Usuario ={
            idusuario: 0,
            name:"TODOS"
        })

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
        complete: () => {
        },
    });
    }

    listaClientes() {
        let tiporol ="CLI";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            this.Clientes = rpta;
            this.Clientes.unshift(this.Cliente ={
                idcliente: 0,
                nomcomercial:"TODOS"
            })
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
            complete: () => {
            },
        });
    }

    ngOnDestroy() {
    if (this.$listSubcription != undefined) {
        this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
    }

    getListakanban(){
    const $getListakanban = this.listaKanbanService.ListaKanban()
        .subscribe({
            next: (rpta:any) => {
                this.events = rpta;
                const event ={
                    listId: 0,
                    title:"TODOS"
                }
                this.events.unshift(event)
            },
            error:(err)=>{
                console.error('error : ',err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: mensajesQuestion.msgErrorGenerico
                })
            },
            complete:() => { }
        });
        this.$listSubcription.push($getListakanban);
    }

    consultarData(): void{
        this.setSpinner(true);
        this.mensajeSpinner = 'Cargando...!';
        console.log('annio xxx', this.annio);
        if (this.annio === null)
            {
                this.messageService.add({severity: 'info', summary: 'Validación', detail: 'Seleccionar Año' });
                return;
            }

        // console.log('annio xxx', this.annio);
            console.log('annio', this.annio.getFullYear());

        const objeto = {
            idusuario: constantesLocalStorage.idusuario,
            idvendedor: this.idvendedor,
            idpreventa: 0,
            idtipoprod: 0,
            idcliente: this.idcliente,
            idlista: this.idestado,
            annio: this.annio.getFullYear(),
            q: this.idQ,
            idproveedor: 0,
            tipoentidad: this.tipoentidad

        }
        console.log('consultarData', objeto);

        const {idusuario, idvendedor, idpreventa, idtipoprod, idcliente, idlista, annio, q, idproveedor, tipoentidad} = objeto;
        this.dataCT = {idusuario, idvendedor, idpreventa, idtipoprod, idcliente, idlista, annio, q, idproveedor, tipoentidad};
        this.setSpinner(false);
    }

    monthlyChartInit() {
        this.chartMonthlyData = this.getChartData();
        this.chartMonthlyOptions = this.getChartOptions();
    }

    getChartData() {
        const { limeColor, amberColor, orangeColor, blueColor, lightblueColor,
            cyanColor, tealColor, greenColor, lightgreenColor } = this.getColors();

        return {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic'],
            datasets: [                
                
                // {
                //     label: '2019',
                //     data: [31, 9, 18, 76, 6, 11, 79],
                //     borderColor: tealColor,
                //     backgroundColor: tealColor,
                //     borderWidth: 2,
                //     fill: true
                // },
                // {
                //     label: '2020',
                //     data: [85, 37, 47, 29, 2, 10, 54],
                //     borderColor: greenColor,
                //     backgroundColor: greenColor,
                //     borderWidth: 2,
                //     fill: true
                // },
                // {
                //     label: '2021',
                //     data: [28, 48, 40, 19, 86, 27, 90],
                //     borderColor: lightgreenColor,
                //     backgroundColor: lightgreenColor,
                //     borderWidth: 2,
                //     fill: true
                // },
               
                // {
                //     label: '2023',
                //     data: [18, 36, 39, 58, 41, 50, 72,50,20,30,25,30,60],
                //     borderColor: orangeColor,
                //     backgroundColor: orangeColor,
                //     borderWidth: 2,
                //     fill: true
                // },
                {
                    label: '2024',
                    data: [31, 4, 35, 74, 47, 35, 46, 4, 35, 74, 80, 50, 90],
                    borderColor: greenColor,
                    backgroundColor: greenColor,
                    borderWidth: 2,
                    fill: true
                },
                {
                    label: '2025',
                    data: [89, 18, 95, 18, 97, 61, 54],
                    borderColor: orangeColor,
                    backgroundColor: orangeColor,
                    borderWidth: 2,
                    fill: true
                }
            ]
        };
    }

    getChartOptions() {
        const textColor = getComputedStyle(document.body).getPropertyValue('--text-color') || 'rgba(0, 0, 0, 0.87)';
        const gridLinesColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';
        const fontFamily = getComputedStyle(document.body).getPropertyValue('--font-family');
        return {
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        fontFamily,
                        color: textColor
                    }
                },
            },
            animation: {
                animateScale: true,
                animateRotate: true
            },
            responsive: true,
            maintainAspectRatio: false,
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
                    categoryPercentage: .9,
                    barPercentage: .8,
                    ticks: {
                        fontFamily,
                        color: textColor
                    },
                    grid: {
                        color: gridLinesColor
                    }
                }
            },
        };
    }

    getColors() {
        const isLight = true;
        return {
            pinkColor: isLight ? '#EC407A' : '#F48FB1',
            purpleColor: isLight ? '#AB47BC' : '#CE93D8',
            deeppurpleColor: isLight ? '#7E57C2' : '#B39DDB',
            indigoColor: isLight ? '#5C6BC0' : '#9FA8DA',
            blueColor: isLight ? '#42A5F5' : '#90CAF9',
            lightblueColor: isLight ? '#29B6F6' : '#81D4FA',
            cyanColor: isLight ? '#00ACC1' : '#4DD0E1',
            tealColor: isLight ? '#26A69A' : '#80CBC4',
            greenColor: isLight ? '#66BB6A' : '#A5D6A7',
            lightgreenColor: isLight ? '#9CCC65' : '#C5E1A5',
            limeColor: isLight ? '#D4E157' : '#E6EE9C',
            yellowColor: isLight ? '#FFEE58' : '#FFF59D',
            amberColor: isLight ? '#FFCA28' : '#FFE082',
            orangeColor: isLight ? '#FFA726' : '#FFCC80',
            deeporangeColor: isLight ? '#FF7043' : '#FFAB91',
            brownColor: isLight ? '#8D6E63' : '#BCAAA4'
        };
    }
    
    dailyTasks: DailyTask[] = [
    {
        id: 1,
        checked: true,
        label: "Prepare personas",
        description: "Create profiles of fictional users representing target audience for product or service.",
        avatar: 'assets/demo/images/avatar/circle/avatar-f-6.png',
        borderColor: 'border-pink-500'
    },
    {
        id: 2,
        checked: false,
        label: "Prepare a user journey map",
        description: "Visual representation of steps a user takes to accomplish a goal within product or service.",
        avatar: 'assets/demo/images/avatar/circle/avatar-f-7.png',
        borderColor: 'border-purple-500'

    },
    {
        id: 3,
        checked: false,
        label: "Prepare wireframes for onboarding screen",
        description: "Create low-fidelity mockups of onboarding screen. Include layout, hierarchy, functionality.",
        avatar: 'assets/demo/images/avatar/circle/avatar-f-8.png',
        borderColor: 'border-blue-500'
    },
    {
        id: 4,
        checked: false,
        label: "Review benchmarks",
        description: "Conduct research on similar products or services to understand market standards and identify opportunities.",
        avatar: 'assets/demo/images/avatar/circle/avatar-f-9.png',
        borderColor: 'border-green-500'
    },
    {
        id: 3,
        checked: false,
        label: "Let a plan with UI Team",
        description: "Collaborate with UI design team to create plan for visual design of product or service.",
        avatar: 'assets/demo/images/avatar/circle/avatar-f-10.png',
        borderColor: 'border-yellow-500'

    },
    ];

    monthlyChartInit2() {
        this.chartMonthlyData2 = this.getChartData2();
        this.chartMonthlyOptions2 = this.getChartOptions2();
    }
    getChartData2() {
        const { limeColor, amberColor, orangeColor, blueColor, lightblueColor,
            cyanColor, tealColor, greenColor, lightgreenColor } = this.getColors();

        return {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Dic'],
            datasets: [   
               
                {
                    label: '2024',
                    data: [31, 4, 35, 74, 47, 35, 46, 4, 35, 74, 80, 50, 90],
                    borderColor: greenColor,
                    backgroundColor: greenColor,
                    borderWidth: 2,
                    fill: true
                },
                {
                    label: '2025',
                    data: [89, 18, 95, 18, 97, 61, 54],
                    borderColor: lightblueColor,
                    backgroundColor: lightblueColor,
                    borderWidth: 2,
                    fill: true
                }
            ]
        };
    }

    getChartOptions2() {
        const textColor = getComputedStyle(document.body).getPropertyValue('--text-color') || 'rgba(0, 0, 0, 0.87)';
        const gridLinesColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';
        const fontFamily = getComputedStyle(document.body).getPropertyValue('--font-family');
        return {
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        fontFamily,
                        color: textColor
                    }
                },
            },
            animation: {
                animateScale: true,
                animateRotate: true
            },
            responsive: true,
            maintainAspectRatio: false,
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
                    categoryPercentage: .9,
                    barPercentage: .8,
                    ticks: {
                        fontFamily,
                        color: textColor
                    },
                    grid: {
                        color: gridLinesColor
                    }
                }
            },
        };
    }

    getDoughnutData() {
        const { blueColor, lightblueColor, cyanColor, tealColor, greenColor,
            lightgreenColor, orangeColor } = this.getColors();
        const borderColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';

        return {
            labels: ['Quota', 'Percentage'],
            datasets: [
                {
                    data: [11, 29],
                    backgroundColor: [blueColor, orangeColor],
                    borderColor
                }
            ]
        };
    }

    getDoughnutOptions() {
        const textColor = getComputedStyle(document.body).getPropertyValue('--text-color') || 'rgba(0, 0, 0, 0.87)';
        const fontFamily = getComputedStyle(document.body).getPropertyValue('--font-family');
        return {
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        fontFamily,
                        color: textColor
                    }
                },
            },
            circumference: 180,
            rotation: -90,
            animation: {
                animateScale: true,
                animateRotate: true
            }
        };
    }
}
