import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
//import { KanbanCard, KanbanList } from 'src/app/demo/api/kanban';
import { CKanbanAppComponent } from '../c-kanban.component';
import { KanbanService } from '../service/kanban.service';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { KanbanList, KanbanCard } from '@interfaces';
import { constantesApp, mensajesSpinner } from '@constantes';

@Component({
    selector: 'c-kanban-list',
    templateUrl: './c-kanban-list.component.html'
    //styleUrls: ['./c-kanban-list.component.scss']
})
export class CKanbanListComponent implements OnInit {

    @Input() list!: KanbanList;
    @Input() listIds!: string[];
    menuItems: MenuItem[] = [];
    title: string = '';
    timeout: any = null;
    isMobileDevice: boolean = false;
    @ViewChild('inputEl') inputEl!: ElementRef;
    @ViewChild('listEl') listEl!: ElementRef;
    selectedKanbanCards: KanbanCard[] = [];
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";
    card : KanbanCard  = {id: "0", title: "Oportunidad sin título", idcliente: 0, description: '', monto: 0, progress: 0, assignees: [], attachments: 0, comments: [], contactos:[], startDate: '', dueDate: '', completed: false, taskList: {title:'Untitled Task List', tasks: []}};

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(public parent: CKanbanAppComponent,
        private kanbanService: KanbanService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        ) { }

    ngOnInit(): void {
        this.isMobileDevice = this.kanbanService.isMobileDevice();

        // this.menuItems = [
        //     {
        //         label: 'List actions', items: [
        //             { separator: true },
        //             { label: 'Copy list', command: () => this.onCopy(this.list) },
        //             { label: 'Remove list', command: () =>  {
        //                 if (this.list.listId) {
        //                     this.onDelete(this.list.listId)
        //                 }
        //             }},
        //         ]
        //     }
        // ];
    }

    // toggleSidebar() {
    //     this.parent.sidebarVisible = true;
    // }

    // onDelete(id: string) {
    //     this.kanbanService.deleteList(id);
    // }

    // onCopy(list: KanbanList) {
    //     this.kanbanService.copyList(list);
    // }

    onCardClick(event: Event, card: KanbanCard) {
        // console.log('card.id', card.id);
        // console.log('onCardClick', card);
        const eventTarget = event.target as HTMLElement;
        if (!(eventTarget.classList.contains('p-button-icon') || eventTarget.classList.contains('p-trigger'))) {
            if (card.id == "0") {
                if (this.list.listId) {
                    this.kanbanService.onCardSelect(card, this.list.listId);
                }
                this.parent.sidebarVisible = true;
            }else{
                if (this.list.listId) {
                    this.setSpinner(true);
                    this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
                    //card.id = this.list.listId;
                    //this.kanbanService.onCardSelect(card, this.list.listId);
                    let idoportunidad = card.id;
                    this.kanbanService.onCardSeleccionar(idoportunidad, this.list.listId).subscribe({
                        next: (rpta: any) => {
                            this.setSpinner(false);
                        //console.info('onCardSeleccionar : ', rpta);
                        //this.assignees = rpta;
                        this.parent.sidebarVisible = true;

                        // if (!rpta.estado) {
                        //     this.messageService.clear();
                        //     this.messageService.add({
                        //     severity: 'info',
                        //     summary: 'Info Usuarios',
                        //     detail: constantesApp._mensajes.msgErrorGenerico,
                        //     });
                        //     return;
                        // }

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

        }
    }

    insertCard() {
        if (this.list.listId) {
            console.log('Insertar...');
            console.log('Insertar...', this.list);
            this.kanbanService.addCard(this.list.listId);
            this.parent.sidebarVisible = true;
            //this.mostrarCard(this.list.listId);
        }
    }

    mostrarCard(){
        this.kanbanService.addCard(this.list.listId);
        this.parent.sidebarVisible = true;
        //this.kanbanService.onCardSelect(this.card, this.list.listId);
    }

    dropCard(event: CdkDragDrop<KanbanCard[]>): void {

        //console.log(event.container.data, 'previous: ',event.previousIndex, 'current: ', event.currentIndex);
        // this.selectedKanbanCards = event.container.data;
        // console.log('selectedKanbanCards : ', this.selectedKanbanCards);
        //console.log(event.currentIndex);

        if (event.previousContainer === event.container) {
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            //console.log('Id de la Lista : ',event.container.id);
            transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);

            let lstData = event.container.data;
            for (let i = 0; i < lstData.length; i++) {
                if (i === event.currentIndex) {

                    // console.log('actual: ', event.currentIndex);
                    // console.log('total: ', lstData.length);
                    // console.log('Invocación al servicio para grabar: ');
                    // console.log('ID Card: ', lstData[i].id);
                    //this.actualizarCard(lstData[i], event.container.id);

                    //this.kanbanService.updateCardLista(lstData[i].id, event.container.id);
                    const $updateCard = this.kanbanService.updateCardLista(lstData[i].id, event.container.id)
                    .subscribe({
                        next: (rpta:any) => {
                        console.log("rpta updateCardLista : ", rpta);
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
                        complete:() => {
                            console.log("rpta updateCardLista complete ");
                        }
                    });
                }
            }
        }
    }

    // actualizarCard(objeto: any, listId: string) {
    //     this.kanbanService.updateCard(objeto, listId);
    // }

    focus() {
        this.timeout = setTimeout(() => this.inputEl.nativeElement.focus(), 1);
    }

    insertHeight(event: any) {
        event.container.element.nativeElement.style.minHeight = '10rem';
    }

    removeHeight(event: any) {
        event.container.element.nativeElement.style.minHeight = '2rem';
    }

}
