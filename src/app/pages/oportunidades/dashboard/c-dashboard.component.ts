import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';
import { Tasks } from '@interfaces';

interface DailyTask {
    idtarea: number;
    estado: boolean;
    text: string;
    // description: string;
    // avatar: string;
    // borderColor: string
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

    constructor(
        private messageService: MessageService,
        private serviceDashboard: DashboardService
    ) {}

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
        //this.listSubcription.push(obtenerFunnel)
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


}
