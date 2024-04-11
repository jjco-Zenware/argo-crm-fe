import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { KanbanService } from './service/kanban.service';
import { KanbanList } from '@interfaces';
import { MessageService } from 'primeng/api';
import { mensajesQuestion, constantesLocalStorage, mensajesSpinner } from '@constantes';

@Component({
    selector: 'app-c-kanban',
    templateUrl: './c-kanban.component.html',
    styleUrls: ['./c-kanban.component.scss'],
})
export class CKanbanAppComponent implements OnInit {

    $listSubcription: Subscription[] = [];
    sidebarVisible: boolean = false;
    lists: KanbanList[] = [];
    listIds: string[] = [];
    style!: HTMLStyleElement;
    isMobileDevice: boolean = false;
    subscription: any;
    visOportunidad: boolean = true;
    visQuote: boolean = false;
    visBussines: boolean = false;
    dataCT:any;
    codigoBC:string="";
    datoKanban:any;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    constructor(
        private messageService: MessageService,
        private kanbanService: KanbanService
    ) {
        //this.getKanbanList();
        // const $lists = this.kanbanService.lists$.subscribe(data => {
        //     this.lists = data;
        //     this.listIds = this.lists.map(l => l.listId || '');
        // });
        // this.$listSubcription.push($lists)
    }

    getOportunidadKanban(dato: any){
        //console.log('getOportunidadKanban retornando del quote... ', dato);
        //console.log('this.datoKanban... ', this.datoKanban);

        this.visOportunidad = true;
        this.visBussines = false;
        this.visQuote = false;
        this.setSpinner(true);

        this.kanbanService.onCardSeleccionar(this.datoKanban.id, this.datoKanban.idlista).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
            this.sidebarVisible = true;
            },
                error: (err) => {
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

    verQuote(dato: any){
        console.log(" verQuote :  ", dato);

        this.visOportunidad = false;
        this.visBussines = false;
        this.visQuote = true;


        this.datoKanban = dato;

        const {id, razonsocial, description, nommoneda, startDate, nomcreador, tipocambio, idlista} = dato;
        this.dataCT = {id, razonsocial, description, nommoneda, startDate, nomcreador, tipocambio, idlista};
    }

    verBussines(dato: any){
        console.log(" verBussines :  ", dato);
        this.datoKanban = dato;

        this.visOportunidad = false;
        this.visBussines = true;
        this.visQuote = false;

        this.codigoBC = dato.id;

    }

    actualizarKanban(){
        console.log("actualizar getKanbanList :  ");
        this.getKanbanList()
    }

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    ngOnInit() {
        this.getKanbanList();
        // this.removeLayoutResponsive();
        // this.isMobileDevice = this.kanbanService.isMobileDevice();
    }

    toggleSidebar() {
        this.sidebarVisible = true;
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
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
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
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico
                    })
                },
                complete:() => { }
            });
        this.$listSubcription.push($kanbanList)
    }

}
