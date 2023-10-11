import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

import { Users } from '@interfaces';
import { MantenimientoService } from '../service/mantenimiento.service';
import { constantesApp } from '@constantes';

interface Anio {
    name: string;
    code: string;
}
interface Trimestre {
    name: string;
    code: string;
    monto: number;
}

@Component({
  selector: 'app-contactos',
  templateUrl: './c-meta.component.html',
})

export class MetaComponent {
    position: string = 'top';

    listPreventas: Users []=[];
    headerTitle: any;
    modalvisible: boolean = false;
    submitted = false;
    data: any;
    idContacto: any;
    idCliente: any;

    anio: Anio[] = [];
    trimestre: Trimestre[] = [];

    blockedDocument: boolean = false;

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(
        public dialogService: DialogService,
        private messageService: MessageService,
         private mantenimientoService: MantenimientoService,
    ) {
        this.listapreventas();
    }

    ngOnInit(): void {

        this.cargarDatos();
    }

    cargarDatos(){
        this.anio = [
            { name: '2023', code: '2023' },
            { name: '2022', code: '2022' },
            { name: '2021', code: '2021' },
            { name: '2020', code: '2020' }
        ];
        this.trimestre = [
            { name: 'Q1 Trimestre 01', code: '1', monto: 150000 },
            { name: 'Q2 Trimestre 02', code: '2', monto: 125000  },
            { name: 'Q3 Trimestre 03', code: '3', monto: 335000  },
            { name: 'Q4 Trimestre 04', code: '4', monto: 445000  }
        ];
    }

    listapreventas() {
        this.setSpinner(true);
        this.mantenimientoService.ListaPreventas().subscribe({
            next: (rpta: any) => {
            console.info('nelistapreventast : ', rpta);
            this.listPreventas = rpta;
            this.setSpinner(false);
            },
            error: (err) => {
                this.setSpinner(false);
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

    getTrimestre(idcliente: any) {
        this.setSpinner(true);
        this.idCliente = idcliente;
        this.mantenimientoService.ListaContactos(idcliente).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.info('next : ', rpta);
            },
            error: (err) => {
                this.setSpinner(false);
                console.info('error : ', err);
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
