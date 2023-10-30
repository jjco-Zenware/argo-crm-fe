import { Component, OnDestroy } from '@angular/core';
import { KanbanCard } from '@interfaces';
import { TaskService } from './service/task.service';
import { constantesApp, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { MessageService } from 'primeng/api';

@Component({
  templateUrl: './c-listaoportunidades.component.html'
})

export class ListaoportunidadesComponent implements OnDestroy{

    //subscription: Subscription;
    lstOportunidad: KanbanCard[] = [];
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(private messageService: MessageService,private taskService: TaskService) {
        this.cargarOportunidades();
        //this.subscription = this.taskService.taskSource$.subscribe(data => this.categorize(data));
    }

    categorize(card: KanbanCard[]) {
        console.log("categorize", card);
        this.lstOportunidad = card;
    }

    ngOnDestroy() {
        //this.subscription.unsubscribe();
    }

    showDialog() {
        this.taskService.showDialog('Create Task', true);
    }

    cargarOportunidades(){
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
        const objeto = {
            idusuario: constantesLocalStorage.idusuario
          }
        this.taskService.OportunidadesLista(objeto)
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
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => {
                    this.setSpinner(false);
                 }
            });
    }

}
