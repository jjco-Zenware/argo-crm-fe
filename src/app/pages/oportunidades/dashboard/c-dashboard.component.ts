import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { MessageService } from 'primeng/api';
import { PublicClientApplication } from '@azure/msal-browser';
import { ActivatedRoute } from '@angular/router';
import { Assignees, Integrante, Reunion } from '@interfaces';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { UIChart } from 'primeng/chart';


interface DailyTask {
    idtarea: number;
    estado: boolean;
    text: string;
}

interface Hora {
    name: string;
}

interface DataSetChart {
    name: string;
    data: string;
}

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})

export class CDashboardComponent implements OnInit, OnDestroy {
    chartOptions = {};

    lstDataOportunidades!: DataSetChart [];
    chartOptionsData: number [] = [];
    chartOptionsLabel: string [] = [];

    dailyTasks: DailyTask[] = [];
    completeTask: number = 0;
    totalTask: number = 0;
    modalvisible: boolean = false;
    headerTitle: any;

    assignees: Assignees[] = [];
    filteredAssignees: Assignees[] = [];

    horas: Hora[] = [];

    horaInicio!: string;
    horaFinal!: string;

    horasFin: Hora[] = [];
    fechaIni: any;
    fechaFin: any;
    descripcion: string = " ";
    titulo: string = " ";
    values!: string[];
    registerForm:any= FormGroup;
    //formValue!: Reunion;
    errorMensaje: string = "";
    integrantes: Integrante[] = [];
    dailyReunion: Reunion[] = [];
    totalReunion: number = 0;

    nomUsuario!: string;

    ordersChart: any;
    ordersOptions: any;
    overviewChartData1: any;
    overviewChartData2: any;
    overviewChartData3: any;
    overviewChartData4: any;
    overviewChartOptions1: any;
    overviewChartOptions2: any;
    overviewChartOptions3: any;
    overviewChartOptions4: any;


    totalCloWon!: number;
    totalCloLos!: number;

    doughnutData: any;
    doughnutOptions: any;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "Cargando...";

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    @ViewChild('doughnut') doughnutViewChild!: UIChart;

    constructor(
        private route: ActivatedRoute,
        private messageService: MessageService,
        private serviceDashboard: DashboardService,
        private utilitariosService: UtilitariosService
    ) {

        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        this.route.data.subscribe((data) => {
            this.getTareasDia(data['dataTareaDias'])
        });

        this.getDataFunnel();
        this.listarReunion();
        this.orderGraphChartInit();

    }

    orderGraphChartInit() {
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

    get f() { return this.registerForm.controls; }

    ngOnInit(): void {
        //this.getDataFunnel();

        this.overviewChartData1 = {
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
        };

        this.overviewChartData2 = {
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
        };

        this.overviewChartData3 = {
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
        };

        this.overviewChartData4 = {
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
        };

        this.overviewChartOptions1 = {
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
        };

        this.overviewChartOptions2 = {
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
        };

        this.overviewChartOptions3 = {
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
        };

        this.overviewChartOptions4 = {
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
        };
    }

    cargarFechas(){
        this.fechaIni= this.utilitariosService.obtenerFechaActualFormat();
        this.fechaFin= this.utilitariosService.obtenerFechaActualFormat();
    }

    listaAsignados() {
        this.serviceDashboard.obtenerUsuarios().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.assignees = rpta;

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    filterAssignees(event: any) {
        let filtered: Assignees[] = [];
        let query = event.query;

        for (let i = 0; i < this.assignees.length; i++) {
            let assignee = this.assignees[i];
            if (
                assignee.name &&
                assignee.name.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(assignee);
            }
        }

        this.filteredAssignees = filtered;
    }

    ngOnDestroy(): void { }

    getDataFunnel() {
        this.setSpinner(true);
        const obtenerFunnel = this.serviceDashboard.obtenerFunnel(2).subscribe({
            next: (rpta: any) => {
                this.chartOptions = rpta[0];
                this.cargarDataChart(rpta[0].data[0].dataPoints);
                this.setSpinner(false);
            },
            error: (err) => {
                console.error('error : ', err);
                this.setSpinner(false);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    cargarDataChart(data:any){
        this.chartOptionsLabel = [];
        this.chartOptionsData = [];
        data.forEach((item:any) => {
            this.chartOptionsLabel.push(item.name)
            this.chartOptionsData.push(item.y)
            if (item.name === 'CLOSED WON') {
                this.totalCloWon = item.y;

            }
            if (item.name === 'CLOSED LOST') {
                this.totalCloLos = item.y;
            }
        });
        this.doughnutChartInit();
    }

    getTareasDia(data: any) {
        const dTask: any[] = data
        this.totalTask = dTask.length;
        this.dailyTasks = dTask;
        this.completeTask = this.dailyTasks.filter((task) => task.estado).length
    }

    changeChecked(id: any) {
        const objeto = {
            idusuario: constantesLocalStorage.idusuario,
            idtarea: id
        }
        const obtenerFunnel = this.serviceDashboard.updateTareasDia(objeto).subscribe({
            next: (rpta: any) => {
                console.log('changeChecked', rpta);
                if (rpta.procesoSwitch == "0") {
                    this.completeTask = this.dailyTasks.filter((task) => task.estado).length
                } else {
                    this.messageService.add({ severity: 'error', detail: "No se puedo completar la Tarea" });
                }
            },
            error: (err) => {
                console.error('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    crearReunion() {

        this.listaAsignados();
        this.headerTitle = "Reuniones"
        this.modalvisible = true;
        this.cargarHoras();
        this.cargarFechas();
    }

    validarDatos():boolean{
        console.log('this.titulo...', this.titulo);
        let _error = false;
        this.errorMensaje="";

           if (this.titulo === " " || this.titulo === "")
           {
                this.errorMensaje="Debe Ingresar Titulo...!";
                _error = true;
           }

           if ( !_error && (this.horaInicio == this.horaFinal ))
           {
                this.errorMensaje="El Rango de hora no es...!";
                _error = true;
           }

           if (!_error && this.filteredAssignees?.length === 0)
           {
                this.errorMensaje="Debe Ingresar Integrantes...!";
                _error = true;
           }

           if (!_error && (this.descripcion === "" || this.descripcion === " "))
           {
                this.errorMensaje="Debe Ingresar Descripción...!";
                _error = true;
           }

           return _error;
         }

    cargarHoras(){
        this.horas = [
            { name: '00:00' },
            { name: '00:30'},
            { name: '01:00'},
            { name: '01:30' },
            { name: '02:00'},
            { name: '02:30' },
            { name: '03:00' },
            { name: '03:30' },
            { name: '04:00' },
            { name: '04:30' },
            { name: '05:00' },
            { name: '05:30' },
            { name: '06:00' },
            { name: '06:30' },
            { name: '07:00' },
            { name: '07:30' },
            { name: '08:00' },
            { name: '08:30' },
            { name: '09:00' },
            { name: '09:30' },
            { name: '10:00' },
            { name: '10:30' },
            { name: '11:00' },
            { name: '11:30' },
            { name: '12:00' },
            { name: '12:30' },
            { name: '13:00' },
            { name: '13:30' },
            { name: '14:00' },
            { name: '14:30' },
            { name: '15:00' },
            { name: '15:30' },
            { name: '16:00' },
            { name: '16:30' },
            { name: '17:00' },
            { name: '17:30' },
            { name: '18:00' },
            { name: '18:30' },
            { name: '19:00' },
            { name: '19:30' },
            { name: '20:00' },
            { name: '20:30' },
            { name: '21:00' },
            { name: '21:30' },
            { name: '22:00' },
            { name: '22:30' },
            { name: '23:00' },
            { name: '23:30' },
            { name: '24:00' },
            { name: '24:30' },
        ];
        this.horasFin = [
            { name: '00:00' },
            { name: '00:30'},
            { name: '01:00'},
            { name: '01:30' },
            { name: '02:00'},
            { name: '02:30' },
            { name: '03:00' },
            { name: '03:30' },
            { name: '04:00' },
            { name: '04:30' },
            { name: '05:00' },
            { name: '05:30' },
            { name: '06:00' },
            { name: '06:30' },
            { name: '07:00' },
            { name: '07:30' },
            { name: '08:00' },
            { name: '08:30' },
            { name: '09:00' },
            { name: '09:30' },
            { name: '10:00' },
            { name: '10:30' },
            { name: '11:00' },
            { name: '11:30' },
            { name: '12:00' },
            { name: '12:30' },
            { name: '13:00' },
            { name: '13:30' },
            { name: '14:00' },
            { name: '14:30' },
            { name: '15:00' },
            { name: '15:30' },
            { name: '16:00' },
            { name: '16:30' },
            { name: '17:00' },
            { name: '17:30' },
            { name: '18:00' },
            { name: '18:30' },
            { name: '19:00' },
            { name: '19:30' },
            { name: '20:00' },
            { name: '20:30' },
            { name: '21:00' },
            { name: '21:30' },
            { name: '22:00' },
            { name: '22:30' },
            { name: '23:00' },
            { name: '23:30' },
            { name: '24:00' },
            { name: '24:30' },
        ];
    }

    grabarReunion(){
        if (this.validarDatos())
        {
            console.log("errorMensaje : ", this.errorMensaje);
            this.messageService.add({severity: 'info', summary: 'Validación...', detail: this.errorMensaje });
            return;
        }

        // const fecha = new Date();
        // const desdeStr = `${fecha.getDate()}/${('0'+(fecha.getMonth()+1)).slice(-2)}/${fecha.getFullYear()}`;

        const objeto = {
            idreunion: 0,
            idorganizador: 1,
            titulo: this.titulo,
            descripcion: this.descripcion,
            s_fechaini: this.fechaIni,
            s_horaini: this.horaInicio,
            s_fechafin: this.fechaFin,
            s_horafin: this.horaFinal,
            integrantes: this.integrantes,
            indvig: true,
            estado: ""
        }
        console.log('parametros reunion',objeto);

        this.serviceDashboard.prcReunion(objeto).subscribe({
            next: (rpta: any) => {
                console.log('prcReunion', rpta);
                if (rpta.procesoSwitch == "0") {
                    this.listarReunion();
                    this.modalvisible = false;
                    this.messageService.add({ severity: 'success', detail: rpta.mensaje });
                } else {
                    this.messageService.add({ severity: 'error', detail: rpta.mensaje });
                }
            },
            error: (err) => {
                console.error('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    listarReunion(){

        const obtenerReuniones = this.serviceDashboard.listarReunion(1).subscribe({
            next: (rpta: any) => {
                console.log('listarReunion', rpta);
               this.dailyReunion = rpta
               this.totalReunion = this.dailyReunion.length;
            },
            error: (err) => {
                console.error('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    async signIn() {

        const msalInstance = new PublicClientApplication({
            auth: {
                //clientId: '3bb562c7-47f1-4ab6-8b75-030fc34f0682',
                clientId: '4ef23981-3c3f-49a5-8e58-419ed530d5bb',
                authority: 'https://login.microsoftonline.com/02157777-a391-40f4-b293-125e2aee9f72',
                redirectUri: 'http://localhost:4200/',
            },
            system: {
                allowNativeBroker: true,
            },
        });
        try {
            console.log("msalInstance : ", msalInstance);
            await msalInstance.initialize();
            //const request = { scopes: ["openid", "profile"] };
            const _login = await msalInstance.loginPopup();
            console.log("_login : ", _login);

            msalInstance.setActiveAccount(null);
            const _acquiereToken = msalInstance.acquireTokenSilent({scopes:["User.Read","User.Write", "Calendar.Read","OnlineMeetings.Read","OnlineMeetings.ReadWrite"]});
            var accessToken = (await _acquiereToken).accessToken;
            await this.callGraphApi(accessToken);

            //await this.callGraphApi(_login.accessToken);
            //const _token = await msalInstance.acquireTokenPopup(request);
            //console.log("_token : ", _token);

            console.log("msalInstance 01 : ", msalInstance);
        } catch (error) {
            console.log("error : ", error);
        }

    }

    async callGraphApiGET(accessToken: string) {
        console.log("callGraphApi 01 : ", accessToken);

        const graphApiUrl = 'https://graph.microsoft.com/v1.0/me';

        const response = await fetch(graphApiUrl, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            }
        });

        console.log("callGraphApi rpta : ", response)

        if (response.ok) {
            const data = await response.json();
            console.log('Respuesta de la API de Microsoft Graph : ', data);
        } else {
            console.error('Error al llamar a la API de Microsoft Graph:', await response.text());
        }
    }

    async callGraphApi(accessToken: string) {
        console.log("callGraphApi 01 : ", accessToken);

        const graphApiUrl = 'https://graph.microsoft.com/v1.0/me/events';
        //const _body = '{"subject":"Reunion 02 - App-Zenware","start":{"dateTime":"2023-09-29T15:45:00","timeZone":"Pacific Standard Time"},"end":{"dateTime":"2023-09-29T16:00:00","timeZone":"Pacific Standard Time"},"body":"Este es una solicitud online meeting desde App ZENWARE","attendees":[{"emailAddress":{"address":"alberto@zenware-la.com"},"type":"required"},{"emailAddress":{"address":"shirley@zenware-la.com"},"type":"required"},{"emailAddress":{"address":"jjcastilloo79@gmail.com"},"type":"required"}],"isOnlineMeeting":"true","allowNewTimeProposals":"true","transactionId":"12345-94949494abcde"}';
        const _body = '{"subject": "Mi primer Teams","body": {"ContentType": "HTML","Content": "Este es una solicitud online meeting"},"start": {"dateTime": "2023-10-05T15:00:00","timeZone": "America/Lima"},"end": {"dateTime": "2023-10-05T16:00:00","timeZone": "America/Lima"},"location": {"displayName": "Oficina Zenware"},"attendees": [{"emailAddress": {"address": "alberto@zenware-la.com"},"type": "required"},{"emailAddress": {"address": "shirley@zenware-la.com"},"type": "required"},{"emailAddress": {"address": "jjcastilloo79@gmail.com"},"type": "required"}],"isOnlineMeeting": true,"allowNewTimeProposals": true,"transactionId": "12345-94949494abcde1"}';

        const response = await fetch(graphApiUrl, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: _body
        });

        console.log("callGraphApi post rpta : ", response)

        if (response.ok) {
            const data = await response.json();
            console.log('Respuesta de la API de Microsoft Graph : ', data);
        } else {
            console.error('Error al llamar a la API de Microsoft Graph:', await response.text());
        }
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

    getDoughnutData() {
        const { blueColor, deeppurpleColor, cyanColor, brownColor, greenColor,
            lightgreenColor, orangeColor } = this.getColors();
        const borderColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';

        return {
            labels: this.chartOptionsLabel, //['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            datasets: [
                {
                    data: this.chartOptionsData, //[11, 29, 71, 33, 28, 95, 6],
                    backgroundColor: [blueColor, deeppurpleColor, cyanColor, brownColor, greenColor, lightgreenColor, orangeColor],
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

    doughnutChartInit() {
        this.doughnutData = this.getDoughnutData();
        this.doughnutOptions = this.getDoughnutOptions();
    }

}


