import { Component, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { KanbanService } from './service/kanban.service';
import { KanbanList } from '@interfaces';
import { MessageService } from 'primeng/api';
import { mensajesQuestion, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UtilitariosService } from 'src/app/services/utilitarios.service';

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
    visTarea: boolean = false;
    dataCT:any;
    codigoBC:string="";
    datoKanban:any;
    frmDatos!: FormGroup;
    dataTarea:any;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";
    lstProveedores: any[] = [];
    lstQ = [
        { id: 0, desQ: 'TODOS' },
        { id: 1, desQ: 'Q1' },
        { id: 2, desQ: 'Q2' },
        { id: 3, desQ: 'Q3' },
        { id: 4, desQ: 'Q4' }
    ];

    constructor(
        private fb: FormBuilder,
        private messageService: MessageService,
        private kanbanService: KanbanService,
        private utilitariosService: UtilitariosService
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
        this.visTarea = false;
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
        this.visTarea = false;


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
        this.visTarea = false;

        this.codigoBC = dato.id;

    }

    verTareas(dato: any){
        console.log(" verBussines :  ", dato);
        //this.datoKanban = dato;

        this.visOportunidad = false;
        this.visBussines = false;
        this.visQuote = false;
        this.visTarea = true;

        this.dataTarea = dato;

    }

    actualizarKanban(){
        console.log("actualizar getKanbanList :  ");
        this.getKanbanList()
    }

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    ngOnInit() {
        this.createFrm();
        this.listaProveedor();
        this.getKanbanList();
        // this.removeLayoutResponsive();
        // this.isMobileDevice = this.kanbanService.isMobileDevice();
    }
    
    createFrm(){
        this.frmDatos = this.fb.group({
          annio: [{value: this.utilitariosService.obtenerFechaInicioMes(),disabled: false}],
          q: [{value: 0 ,disabled: false}],
          idusuario: [{value: constantesLocalStorage.idusuario,disabled: false}],
          idproveedor: [{value: 0,disabled: false}],
        })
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
            ...this.frmDatos.value,
            annio: this.frmDatos.value.annio.getFullYear()
          }
        console.log(" getKanbanList : ", objeto);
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

    listaProveedor() {
        let tiporol ="CLI";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            this.lstProveedores = rpta;
            const objeto = {
                idcliente: 0,
                nomcomercial:"TODOS"
            }
            this.lstProveedores.unshift(objeto)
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

}
