import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';

@Component({
    selector: 'app-c-dashboard',
    templateUrl: './c-dashboard.component.html',
    styleUrls: ['./c-dashboard.component.scss'],
})
export class CDashboardComponent implements OnInit, OnDestroy {
    chartOptions = {};

    constructor(
        private messageService: MessageService,
        private serviceDashboard: DashboardService
    ) {}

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
        //this.listSubcription.push(obtenerFunnel)
    }
}
