import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import {  MenuItem, MessageService } from 'primeng/api';
import {  KanbanCard } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { TaskService } from '../service/task.service';

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit {

    @Input() cardList!: KanbanCard[];

    @Input() title!: string;

    @ViewChild('menu') menu!: Menu;

    oportunidad!: KanbanCard;
    headerTitle: any;
    desOportunidad: any;
    iniOportunidad: any;
    finOportunidad: any;
    nomCliente: any;
    monto: any;
    moneda: any;
    oporvisible: boolean = false;
    members: any;
    tareas: any;
    blockedDocument: boolean = false;
    menuItems: MenuItem[] = [];
    menuItem!: MenuItem;
    acciones: any;
    modalvisible: boolean = false;
    headerTitleAccion!: string;
    btnTitleAccion!: string;
    btnIdAccion!: number;
    errorMensaje: string = "";
    descripcion: string = "";
    btnIconAccion!: string;
    btnColor!: string;

    setSpinner(valor: boolean) {
    this.blockedDocument = valor;
    }

    constructor(private messageService: MessageService, private taskService: TaskService) {
      }

    ngOnInit(): void {
        //this.cargarMenu();
     }

    cargarMenu(data:any){
        this.menuItems = [];
        data.forEach((item:any) => {
            this.menuItems.push({
                label: item.nomtrx,
                icon: 'pi pi-cog',
                command:  () => this.onAccion(item)
            })
        });
    }

    onAccion(item:any) {
        console.log(item);
        this.descripcion = "";
        this.modalvisible = true;

        this.headerTitleAccion = item.nomtrx;
        this.btnTitleAccion = item.nomtrxbtn;
        this.btnIdAccion = item.idtrx;
        this.btnIconAccion = item.icono;
        this.btnColor = item.clasebtn;

    }

    procesarTRX(codigo:number) {
        if (this.validarDatos())
        {
            console.log("errorMensaje : ", this.errorMensaje);
            this.messageService.add({severity: 'info', summary: 'Validación...', detail: this.errorMensaje });
            return;
        }

        const objeto = {
            idtrx: codigo,
            idusuario: constantesLocalStorage.idusuario,
            descripcion: this.descripcion,
            idoportunidad: this.oportunidad.id
        }
        console.log('Accion de oportunidad',objeto);

        this.taskService.procesarTrx(objeto).subscribe({
            next: (rpta: any) => {
                console.log('prcReunion', rpta);
                if (rpta.procesoSwitch == "0") {
                    this.modalvisible = false;
                    this.messageService.add({ severity: 'success', detail: rpta.mensaje });
                    this.cargarOportunidades();
                } else {
                    this.messageService.add({ severity: 'error', detail: rpta.mensaje });
                }
            },
            error: (err) => {
                console.error('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => { },
        });
    }

    cargarOportunidades(){
        const objeto = {
            idusuario: constantesLocalStorage.idusuario
          }
        this.taskService.OportunidadesLista(objeto)
            .subscribe({
                next: (rpta:any) => {
                    this.cardList = rpta;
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
                    this.setSpinner(false);
                 }
            });
    }

    parseDate(dueDate: string) {
        //console.log(dueDate);
        let mes = dueDate.substring(3,5);
        let dia = dueDate.substring(0,2);
        let anio = dueDate.substring(6,10);

        let fecha = mes+'/'+dia+'/'+anio;
        //console.log(fecha);
        return new Date(fecha)
            .toUTCString()
            .split(' ')
            .slice(1, 4)
            .join(' ');
    }

    onVer(event: Event, data: KanbanCard) {
        this.headerTitle =  data.title;
        this.desOportunidad = data.description;
        this.iniOportunidad = data.startDate;
        this.finOportunidad = data.dueDate;
        this.nomCliente = data.razonsocial;
        this.monto = data.monto;
        this.moneda = data.simbmoneda;
        this.members = data.assignees;
        this.tareas = data.taskList;
        this.oporvisible=true;
    }

    toggleMenu(event: Event, data: KanbanCard) {
        if (data.acciones && data.acciones.length > 0 ){
            this.cargarMenu(data.acciones);
            console.log('toggleMenu', data);
            this.oportunidad = data;
            this.menu.toggle(event);
        }
    }

    validarDatos():boolean{
        let _error = false;
        this.errorMensaje="";

        if (this.descripcion === " " || this.descripcion === "")
        {
            this.errorMensaje="Debe Ingresar Descripción...!";
            _error = true;
        }

        return _error;
    }

    businessCase(event: Event, data: KanbanCard)  {

      }
}
