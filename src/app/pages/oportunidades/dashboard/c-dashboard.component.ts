import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';
import { PublicClientApplication } from '@azure/msal-browser';
import { ActivatedRoute } from '@angular/router';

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
        private route: ActivatedRoute,
        private messageService: MessageService,
        private serviceDashboard: DashboardService
    ) {
        this.route.data.subscribe((data) => {
            this.getTareasDia(data['dataTareaDias'])
        });
    }

    ngOnInit(): void {
        this.getDataFunnel();
    }

    ngOnDestroy(): void { }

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
            complete: () => { },
        });
    }

    getTareasDia(data: any) {
        const dTask: any[] = data
        this.totalTask = dTask.length;
        this.dailyTasks = dTask;
        this.completeTask = this.dailyTasks.filter((task) => task.estado).length
    }

    changeChecked(id: any) {
        const objeto = {
            idusuario: 1,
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
            await this.callGraphApi(_login.accessToken);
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
        const _body = '{"subject": "Mi primer Teams","body": {"ContentType": "HTML","Content": "Este es una solicitud online meeting"},"start": {"dateTime": "2023-09-29T15:00:00","timeZone": "America/Lima"},"end": {"dateTime": "2023-09-29T16:00:00","timeZone": "America/Lima"},"location": {"displayName": "Oficina Zenware"},"attendees": [{"emailAddress": {"address": "alberto@zenware-la.com"},"type": "required"},{"emailAddress": {"address": "shirley@zenware-la.com"},"type": "required"}],"isOnlineMeeting": true,"allowNewTimeProposals": true,"transactionId": "12345-94949494abcde"}';
        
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

}


