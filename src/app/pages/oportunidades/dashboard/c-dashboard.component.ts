import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';
import { PublicClientApplication } from '@azure/msal-browser';

interface DailyTask {
    idtarea: number;
    estado: boolean;
    text: string;
}

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})

export class CDashboardComponent implements OnInit, OnDestroy {
    chartOptions = {};
    dailyTasks: DailyTask[] = [];
    completeTask: number = 0;
    totalTask: number = 0;
    modalvisible: boolean = false;
    headerTitle: any;

    constructor(
        private messageService: MessageService,
        private serviceDashboard: DashboardService
    ) { 
        //this.getTareasDia();
    }

    ngOnInit(): void {
        this.getDataFunnel();
    }

    ngOnDestroy(): void {}

    getDataFunnel() {
        const obtenerFunnel = this.serviceDashboard.obtenerFunnel(2).subscribe({
            next: (rpta: any) => {
                this.chartOptions = rpta[0];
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
            complete: () => {},
        });
    }

    getTareasDia() {
        const objeto = {
            idusuario: 1
          }
        const obtenerFunnel = this.serviceDashboard.listaTareasDia(objeto).subscribe({
            next: (rpta: any) => {
                debugger;
                console.log('getTareasDia',rpta);
                this.dailyTasks = rpta;
                this.totalTask = this.dailyTasks.length;
                this.completeTask = this.dailyTasks.filter((task) => task.estado).length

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
            complete: () => {},
        });
    }

    changeChecked(id: any) {
        const objeto = {
            idusuario: 1,
            idtarea: id
          }
        const obtenerFunnel = this.serviceDashboard.updateTareasDia(objeto).subscribe({
            next: (rpta: any) => {
                console.log('changeChecked',rpta);
                if (rpta.procesoSwitch == "0") {
                    this.completeTask = this.dailyTasks.filter((task) => task.estado).length
                }else{
                    this.messageService.add({severity: 'error', detail: "No se puedo completar la Tarea" });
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
            complete: () => {},
        });
    }

    crearReunion() {
        this.headerTitle = "Crear reunión"
        this.modalvisible = true;
    }

    async signIn() {
        const msalInstance = new PublicClientApplication({
            auth: {
                clientId: '3bb562c7-47f1-4ab6-8b75-030fc34f0682',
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
            
            //const _token = await msalInstance.acquireTokenPopup(request);
            //console.log("_token : ", _token);
    
            console.log("msalInstance 01 : ", msalInstance);
        } catch (error) {
            console.log("error : ", error);
        }

    }
}


