import { Component, OnDestroy } from '@angular/core';
import { KanbanCard } from '@interfaces';
import { OportunidadService } from './service/oportunidad.service';
import { mensajesQuestion, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';

@Component({
  templateUrl: './c-listaoportunidades.component.html'
})

export class ListaoportunidadesComponent implements OnDestroy{

    $listSubcription: Subscription[] = [];
    lstOportunidad: KanbanCard[] = [];
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(private messageService: MessageService,private oportunidadService: OportunidadService) {
        this.cargarOportunidades();
    }

    categorize(card: KanbanCard[]) {
        console.log('lstOportunidad...', card);
        this.lstOportunidad = card;
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
          }
    }

    showDialog() {
        this.oportunidadService.showDialog('Create Task', true);
    }

    cargarOportunidades(){
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
        const objeto = {
            idusuario: constantesLocalStorage.idusuario
          }
          const $listarOportunidad = this.oportunidadService.OportunidadesLista(objeto)
            .subscribe({
                next: (rpta:any) => {
                    this.setSpinner(false);
                    this.categorize(rpta);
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
                    this.setSpinner(false);
                 }
            });
            this.$listSubcription.push($listarOportunidad);

    }

}
