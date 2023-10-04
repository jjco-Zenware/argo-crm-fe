import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { Subscription, map, tap } from 'rxjs';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { KanbanService } from './service/kanban.service';
import { KanbanList } from '@interfaces';
import { MessageService } from 'primeng/api';
import { constantesApp, constantesLocalStorage } from '@constantes';

@Component({
    selector: 'app-c-kanban',
    templateUrl: './c-kanban.component.html',
    styleUrls: ['./c-kanban.component.scss'],
})
export class CKanbanAppComponent implements OnInit, OnDestroy {

    $listSubcription: Subscription[] = [];
    sidebarVisible: boolean = false;
    lists: KanbanList[] = [];
    listIds: string[] = [];
    style!: HTMLStyleElement;
    isMobileDevice: boolean = false;
    subscription: any;
    //actualizarK?: string;

    constructor(
        private messageService: MessageService,
        private kanbanService: KanbanService,
    ) {
        this.getKanbanList();
        const $lists = this.kanbanService.lists$.subscribe(data => {
            this.lists = data;
            this.listIds = this.lists.map(l => l.listId || '');
        });
        this.$listSubcription.push($lists)
    }

    actualizarKanban(){
        console.log("actualizar getKanbanList :  ");
        this.getKanbanList()
    }

    // actualizarKanbanLista(){
    //     console.log("actualizarKanbanLista : ");
    //     this.getKanbanList();
    // }

    blockedDocument: boolean = false;

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    ngOnInit() {
        this.removeLayoutResponsive();
        this.isMobileDevice = this.kanbanService.isMobileDevice();
    }

    // ngOnDestroy(): void {
    //     this.subscription.unsubscribe();
    //     if (this.$listSubcription != null) {
    //             this.$listSubcription.forEach((sub) => {
    //             sub.unsubscribe();
    //         });
    //     }
    //     document.head.removeChild(this.style);
    // }

    toggleSidebar() {
        this.sidebarVisible = true;
    }

    addList() {
        //this.kanbanService.addList();
    }

    dropList(event: CdkDragDrop<KanbanList[]>) {
        moveItemInArray(
            event.container.data,
            event.previousIndex,
            event.currentIndex
        );
    }

    removeLayoutResponsive() {
        this.style = document.createElement('style');
        this.style.innerHTML = `
                .layout-content {
                    width: 100%;
                }

                .layout-topbar {
                    width: 100%;
                }
            `;
        document.head.appendChild(this.style);
    }

    getKanbanList(){
        this.setSpinner(true);
        const objeto = {
            nombreUsuario: "",
            clave: "",
            idusuario: constantesLocalStorage.idusuario
          }
        const $kanbanList = this.kanbanService.kanbanList(objeto)
            .subscribe({
                next: (rpta:any) => {
                    this.setSpinner(false);
                    console.log("rpta service : ", rpta);
                    this.lists = rpta.listas;
                    this.listIds = this.lists.map(l => l.listId || '');
                },
                error:(err)=>{
                    this.setSpinner(false);
                    //console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => { }
            });
        this.$listSubcription.push($kanbanList)
    }

    ngOnDestroy(): void {
        this.subscription?.unsubscribe();
    }
}
