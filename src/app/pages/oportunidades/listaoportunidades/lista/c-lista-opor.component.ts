import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import {  MenuItem, MessageService } from 'primeng/api';
import {  KanbanCard } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { OportunidadService } from '../service/oportunidad.service';
import { CDetalleOportunidadComponent } from '../modal-oportunidad/m-detalle-opor.component';
import { DialogService } from 'primeng/dynamicdialog';
import { CBusinessOportunidadComponent } from '../c-bc-oportunidad/c-bc-opor.component';
import { CCotizaOportunidadComponent } from '../c-ct-opotunidad/c-ct-opor.component';

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    styleUrls: ['./c-lista-opor.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit {

    @Input() cardList!: KanbanCard[];
    @Input() title!: string;
    @ViewChild('menu') menu!: Menu;

    oportunidad!: KanbanCard;
    headerTitle: any;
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


    constructor(
        private messageService: MessageService,
        private oportunidadService: OportunidadService,
        public dialogService: DialogService,
        ) {
      }

    ngOnInit(): void {
        //this.cargarMenu();
     }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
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

        this.oportunidadService.procesarTrx(objeto).subscribe({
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
        this.oportunidadService.OportunidadesLista(objeto)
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
        const mes = dueDate.substring(3,5);
        const dia = dueDate.substring(0,2);
        const anio = dueDate.substring(6,10);

        const fecha = mes+'/'+dia+'/'+anio;
        //console.log(fecha);
        return new Date(fecha)
            .toUTCString()
            .split(' ')
            .slice(1, 4)
            .join(' ');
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

    onVer(data: KanbanCard) {
        console.log('data...', data);
        const ref = this.dialogService.open(CDetalleOportunidadComponent, {
            data: data,
            header: data.title,
            closeOnEscape: false,
            width:'35%'
        });
      }

    businessCase(event: Event, data: KanbanCard)  {
        const ref = this.dialogService.open(CBusinessOportunidadComponent, {
            data: data,
            header: "Business Case - " + data.title,
            closeOnEscape: false,
            width:'80%'
        });
    }

    quote(event: Event, data: KanbanCard)  {
        const ref = this.dialogService.open(CCotizaOportunidadComponent, {
            data: data,
            header: "Quote - " + data.title,
            closeOnEscape: false,
            width:'80%'
        });
    }
}
