import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild, OnDestroy } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { KanbanCard } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesLocalStorage, mensajesQuestion, mensajesSpinner } from '@constantes';
import { OportunidadService } from '../service/oportunidad.service';
import { CDetalleOportunidadComponent } from '../modal-oportunidad/m-detalle-opor.component';
import { DialogService } from 'primeng/dynamicdialog';
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { CListadoFileComponent } from '../c-listado-file/c-listado-file.component';
import { ListaKanbanService } from 'src/app/pages/configuracion/kanbanestados/service/listakanban.service';
import { CModalExcTransacComponent } from '../modal-exc-transac/modal-exc-transac.component';

@Component({
    selector: 'app-lista-opor',
    templateUrl: './c-lista-opor.component.html',
    styleUrls: ['./c-lista-opor.component.scss'],
    //changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClistaOporComponent implements OnInit, OnDestroy {
    $listSubcription: Subscription[] = [];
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
    errorMensaje: string = "";
    visOportunidad: boolean = true;
    visBussines: boolean = false;
    visQuote: boolean = false;
    dataCT:any;
    dataBC:any;
    events: any;
    selectedProdColor: string = "#27ECCB";

    codigoBC: string = '';
    cols: any[] = [];
    mensajeSpinner: string = "";

    constructor(
        private serviceSharedApp: SharedAppService,
        private oportunidadService: OportunidadService,
        public dialogService: DialogService,
        private listaKanbanService: ListaKanbanService,
        private messageService: MessageService,
    ) { }

    ngOnInit(): void {
        this.getListakanban();
        this.cols = [
            { field: 'id', header: 'OPORTUNIDAD' },
            { field: 'title', header: 'OPORTUNIDAD' },
            { field: 'nomcreador', header: 'VENDEDOR' },
            { field: 'nompreventa', header: 'PREVENTA' },
            { field: 'nomcomercial', header: 'CLIENTE' },
            //{ field: 'nomproveedor', header: 'PROVEEDOR' },
            { field: 'monto', header: 'MONTO' },
            { field: 'nomlista', header: 'ESTADO' },
            { field: 'startDate', header: 'FECHA' },
        ];
     }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
    }

    cargarMenu(data: any) {
        this.menuItems = [];
        data.forEach((item: any) => {
            this.menuItems.push({
                label: item.nomtrx,
                icon: 'pi pi-cog',
                command: () => this.onAccion(item)
            })
        });
    }

    onAccion(item: any) {
        this.oportunidad.idtrx = item.idtrx;

        const ref = this.dialogService.open(CModalExcTransacComponent, {
            data: this.oportunidad,
            header: item.nomtrx +' - '+  this.oportunidad.id,
            closeOnEscape: false,
            styleClass: 'testDialog',
            width: '50%'
        });

        ref.onClose.subscribe(() => {
            this.actualizarLista();
          });
      }

  

    cargarOportunidades() {
        const $OportunidadesLista = this.oportunidadService.OportunidadesLista({ idusuario: constantesLocalStorage.idusuario })
            .subscribe({
                next: (rpta: any) => {
                    this.cardList = rpta;
                    this.setSpinner(false);
                },
                error: (err) => {
                    this.setSpinner(false);
                    this.serviceSharedApp.messageToast();
                },
                complete: () => { }
            });
        this.$listSubcription.push($OportunidadesLista)
    }

    toggleMenu(event: Event, data: KanbanCard) {
        console.log('toggleMenu', data);

        if (data.acciones) {
            this.cargarMenu(data.acciones);
            this.oportunidad = data;
            this.menu.toggle(event);
        }
    }

  

    onVer(data: KanbanCard) {
        //console.log('dataxxxxxxx...', data);
        const ref = this.dialogService.open(CDetalleOportunidadComponent, {
            data: data,
            header: 'N° ' + data.id +' - '+ data.title,
            closeOnEscape: false,
            styleClass: 'testDialog',
            width: '60%'
        });
    }

    businessCase(data: KanbanCard) {
        this.visOportunidad = false;
        this.visQuote =  false;
        this.visBussines = true;

        this.codigoBC = data.id;
    }

    quote(data: KanbanCard) {
        console.log("data : ", data);
        this.visOportunidad = false;
        this.visBussines = false;
        this.visQuote =  true;

        const {id, razonsocial, description, nommoneda, startDate, nomcreador, tipocambio} = data;
        this.dataCT = {id, razonsocial, description, nommoneda, startDate, nomcreador, tipocambio};
    }

    anexos(dato: any, param: string) {
        console.log("anexos : ", dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { idoportunidad: dato.id , codtipoproc: 1, idnroproceso: 0, parametro: param},
            header: dato.title,
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
        });
        ref.onClose.subscribe(() => {
            this.actualizarLista();
          });
    }

    getOportunidad(dato:boolean){
        this.visOportunidad = true;
        this.visBussines = false;
    }

    getListakanban(){

        const $getListakanban = this.listaKanbanService.ListaKanban()
            .subscribe({
                next: (rpta:any) => {
                    console.log("rpta getListakanban : ", rpta);
                    this.events = rpta;
                },
                error:(err)=>{
                    console.error('error : ',err);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico
                    })
                },
                complete:() => { }
            });
            this.$listSubcription.push($getListakanban);

    }

    actualizarLista(){
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista;

        const $OportunidadesLista = this.oportunidadService.OportunidadesLista({ idusuario: constantesLocalStorage.idusuario })
        .subscribe({
            next: (rpta: any) => {
                this.cardList = rpta;
                console.log("rpta actualizarLista : ", rpta);
                this.setSpinner(false);
            },
            error: (err) => {
                this.setSpinner(false);
                this.serviceSharedApp.messageToast();
            },
            complete: () => { }
        });
    this.$listSubcription.push($OportunidadesLista)
    }
}
