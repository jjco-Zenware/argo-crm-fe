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
    totalTask!: number;
    modalvisible: boolean = false;
    headerTitle: any;

    constructor(
        private messageService: MessageService,
        private serviceDashboard: DashboardService
    ) { }

    ngOnInit(): void {
        this.getTareasDia();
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

    clientId = '3bb562c7-47f1-4ab6-8b75-030fc34f0682';
    redirectUri = 'http://localhost:3000'; // Debe coincidir con la configuración de tu aplicación en Azure AD
    authority = 'https://login.microsoftonline.com/02157777-a391-40f4-b293-125e2aee9f72';
    scopes = ['user.read']; // Especifica aquí los permisos delegados necesarios

    pca = new PublicClientApplication({
        auth: {
            clientId : this.clientId,
            redirectUri: this.redirectUri,
            authority: this.authority,
        },
    });

    async signIn() {
        try {
            const loginResponse = await this.pca.loginPopup({
            scopes: this.scopes,
            });

            const accessToken = loginResponse.accessToken;

            // Ahora puedes usar el accessToken para realizar llamadas a la API de Microsoft Graph
            await this.callGraphApi(accessToken);
            console.log('rpta accessToken', accessToken);
        } catch (error) {
            console.error('Error al iniciar sesión:', error);
        }
    }

    async callGraphApi(accessToken: string) {
        const graphApiUrl = 'https://graph.microsoft.com/v1.0/me';

    //     const response = await fetch(graphApiUrl, {
    //       headers: {
    //         Authorization: Bearer ${accessToken},
    //       },
    //     });

    //     if (response.ok) {
    //       const data = await response.json();
    //       console.log('Respuesta de la API de Microsoft Graph:', data);
    //     } else {
    //       console.error('Error al llamar a la API de Microsoft Graph:', await response.text());
    //     }
    }
}


