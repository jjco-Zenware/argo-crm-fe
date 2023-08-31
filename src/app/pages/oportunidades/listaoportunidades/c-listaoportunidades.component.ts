import { Component, OnDestroy } from '@angular/core';
import { KanbanCard } from '@interfaces';
import { Subscription } from 'rxjs';
import { TaskService } from './service/task.service';
import { constantesApp } from '@constantes';
import { MessageService } from 'primeng/api';

@Component({
  templateUrl: './c-listaoportunidades.component.html'
})

export class ListaoportunidadesComponent implements OnDestroy{

    //subscription: Subscription;

    lstOportunidad: KanbanCard[] = [];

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
        const objeto = {
            idusuario: 1
          }
        this.taskService.OportunidadesLista(objeto)
            .subscribe({
                next: (rpta:any) => {
                    //console.log("rpta OportunidadesLista : ", rpta);
                    this.categorize(rpta);
                },
                error:(err)=>{
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => { }
            });
    }

}
