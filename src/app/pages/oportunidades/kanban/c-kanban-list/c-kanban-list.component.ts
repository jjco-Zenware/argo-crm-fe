import { Component, OnInit, Input, ElementRef, ViewChild, EventEmitter, Output, OnDestroy } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { CKanbanAppComponent } from '../c-kanban.component';
import { KanbanService } from '../service/kanban.service';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { KanbanList, KanbanCard } from '@interfaces';
import { constantesLocalStorage, mensajesQuestion, mensajesSpinner } from '@constantes';
import { OportunidadService } from '../../listaoportunidades/service/oportunidad.service';
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { MenuService } from 'src/app/@core/app.menu.service';
import { WebSocketService } from '../service/WebSocketService.service';

@Component({
    selector: 'c-kanban-list',
    templateUrl: './c-kanban-list.component.html',
    styleUrls: ['./c-kanban-list.component.scss']
})
export class CKanbanListComponent implements OnInit, OnDestroy{

    $listSubcription: Subscription[] = [];

    @Output() actualizarKanban = new EventEmitter<string>();

    @Input() list!: KanbanList;
    @Input() listIds!: string[];
    menuItems: MenuItem[] = [];
    title: string = '';
    timeout: any = null;
    isMobileDevice: boolean = false;
    @ViewChild('inputEl') inputEl!: ElementRef;
    @ViewChild('listEl') listEl!: ElementRef;
    //selectedKanbanCards: KanbanCard[] = [];
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";
    card : KanbanCard  = {id: "0", idlista:1,  title: "", idcliente: 0, description: '', monto: 0, tipocambio: 0,progress: 0, assignees: [], attachments: 0, comments: [], contactos:[], regoportunidadesext:[], preventas:[], startDate: '', dueDate: '', completed: false , codigoproyecto: '0', taskList: {title:'Untitled Task List', tasks: []}};
    lists: KanbanList[] = [];

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(public parent: CKanbanAppComponent,
        private kanbanService: KanbanService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService,
        private oportunidadService: OportunidadService,
        private serviceSharedApp: SharedAppService,
        private menuService: MenuService,
        private wsService: WebSocketService
        ) {
           
        }

    ngOnInit(): void {
        this.wsService.connect();
        this.isMobileDevice = this.kanbanService.isMobileDevice();
    }

    onCardClick(event: Event, card: KanbanCard) {
        console.log('onCardClick...', card);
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
                    this.mensajeSpinner = mensajesSpinner.msjRecuperaRegistro
                    let idoportunidad = card.id;
                    this.kanbanService.onCardSeleccionar(idoportunidad, this.list.listId).subscribe({
                        next: (rpta: any) => {
                            this.setSpinner(false);
                        this.parent.sidebarVisible = true;
                        },
                            error: (err) => {
                                this.setSpinner(false);
                            console.info('error : ', err);
                            this.messageService.clear();
                            this.messageService.add({
                                severity: 'error',
                                summary: 'Error',
                                detail: mensajesQuestion.msgErrorGenerico,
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
            //console.log('Insertar...', this.list);
            this.kanbanService.addCard(this.list.listId);
            this.parent.sidebarVisible = true;
        }
    }

    mostrarCard(){
        this.kanbanService.addCard(this.list.listId);
        this.parent.sidebarVisible = true;
    }

    dropCard(event: CdkDragDrop<KanbanCard[]>): void {        

        this.setSpinner(true);
        this.mensajeSpinner = 'Procesando...';

        if (event.previousContainer === event.container) {
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);

            let lstData = event.container.data;
            for (let i = 0; i < lstData.length; i++) {
                this.setSpinner(true);
        this.mensajeSpinner = 'Procesando...';
                if (i === event.currentIndex) {

                    const objeto = {
                        idusuario: constantesLocalStorage.idusuario,
                        idlistadestino: event.container.id,
                        idoportunidad: lstData[i].id
                    }

                    const $procesarTrxKanban = this.oportunidadService.procesarTrxKanban(objeto).subscribe({
                        next: (rpta: any) => {
                            console.log('procesarTrxKanban', rpta);
                            if (rpta.procesoSwitch === 0) {
                               if (event.container.id === '2') {                        
                                    let msg = '100#' + lstData[i].idpreventa +'#' + lstData[i].id ;
                                    this.wsService.sendMessage(msg);
                                }
                            }
                            this.actualizarKanban.emit();                            
                            
                            this.setSpinner(false);
                            this.serviceSharedApp.messageToast({
                                severity: rpta.procesoSwitch == "0" ? 'success' : 'warn',
                                summary: rpta.procesoSwitch == "0" ? 'Exito' : 'Warning',
                                detail: rpta.mensaje
                            });
                        },
                        error: (err) => {
                            console.error('error : ', err);
                            this.serviceSharedApp.messageToast();
                        },
                        complete: () => { 
                            
                        },
                    });
                    this.$listSubcription.push($procesarTrxKanban)
                }
                this.setSpinner(false);
            }
        }
    }

    focus() {
        this.timeout = setTimeout(() => this.inputEl.nativeElement.focus(), 1);
    }

    insertHeight(event: any) {
        event.container.element.nativeElement.style.minHeight = '10rem';
    }

    removeHeight(event: any) {
        event.container.element.nativeElement.style.minHeight = '2rem';
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    } 

}
