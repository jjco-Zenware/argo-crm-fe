import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

import { Users } from '@interfaces';
import { MantenimientoService } from '../service/mantenimiento.service';
import { constantesApp, mensajesSpinner } from '@constantes';

@Component({
  selector: 'app-contactos',
  templateUrl: './c-preventa.component.html'
})

export class PreventaComponent {
    position: string = 'top';

    listPreventas: Users []=[];
    headerTitle: any;
    modalvisible: boolean = false;
    submitted = false;
    data: any;
    idContacto: any;
    idCliente: any;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    constructor(
        public dialogService: DialogService,
        private messageService: MessageService,
         private mantenimientoService: MantenimientoService,
    ) {
        this.listapreventas();
    }

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    ngOnInit(): void {  }

    listapreventas() {
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista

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
}
