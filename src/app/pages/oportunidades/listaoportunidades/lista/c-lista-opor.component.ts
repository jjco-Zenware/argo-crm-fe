import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { KanbanCard } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesLocalStorage } from '@constantes';
import { OportunidadService } from '../service/oportunidad.service';
import { CDetalleOportunidadComponent } from '../modal-oportunidad/m-detalle-opor.component';
import { DialogService } from 'primeng/dynamicdialog';
/*import { CBusinessOportunidadComponent } from '../c-bc-oportunidad/c-bc-opor.component';
import { CCotizaOportunidadComponent } from '../c-ct-opotunidad/c-ct-opor.component';*/
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { CListadoFileComponent } from '../c-listado-file/c-listado-file.component';

@Component({
    selector: 'app-task-list',
    templateUrl: './c-lista-opor.component.html',
    styleUrls: ['./c-lista-opor.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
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
    headerTitleAccion!: string;
    btnTitleAccion!: string;
    btnIdAccion!: number;
    errorMensaje: string = "";
    descripcion: string = "";
    btnIconAccion!: string;
    btnColor!: string;
    visOportunidad: boolean = true;
    visBussines: boolean = false;
    visQuote: boolean = false;
    codigoBC:string = '';
    //codigoQ:string = '';
    dataCT:any;

    constructor(
        private serviceSharedApp: SharedAppService,
        private oportunidadService: OportunidadService,
        public dialogService: DialogService,
    ) { }

    ngOnInit(): void { }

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
        console.log(item);
        this.descripcion = "";
        this.modalvisible = true;

        this.headerTitleAccion = item.nomtrx;
        this.btnTitleAccion = item.nomtrxbtn;
        this.btnIdAccion = item.idtrx;
        this.btnIconAccion = item.icono;
        this.btnColor = item.clasebtn;
    }

    procesarTRX(codigo: number) {
        if (this.validarDatos()) {
            console.log("errorMensaje : ", this.errorMensaje);
            this.serviceSharedApp.messageToast({ severity: 'info', summary: 'Validación...', detail: this.errorMensaje });
            return;
        }

        const objeto = {
            idtrx: codigo,
            idusuario: constantesLocalStorage.idusuario,
            descripcion: this.descripcion,
            idoportunidad: this.oportunidad.id
        }

        const $procesarTrx = this.oportunidadService.procesarTrx(objeto).subscribe({
            next: (rpta: any) => {
                console.log('prcReunion', rpta);
                if (rpta.procesoSwitch == "0") {
                    this.modalvisible = false;
                    this.cargarOportunidades();
                }

                this.serviceSharedApp.messageToast({
                    severity: rpta.procesoSwitch == "0" ? 'success' : 'error',
                    summary: rpta.procesoSwitch == "0" ? 'Exito' : 'Info',
                    detail: this.errorMensaje
                });
            },
            error: (err) => {
                console.error('error : ', err);
                this.serviceSharedApp.messageToast();
            },
            complete: () => { },
        });
        this.$listSubcription.push($procesarTrx)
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
        if (data.acciones && data.acciones.length > 0) {
            this.cargarMenu(data.acciones);
            console.log('toggleMenu', data);
            this.oportunidad = data;
            this.menu.toggle(event);
        }
    }

    validarDatos(): boolean {
        let _error = false;
        this.errorMensaje = "";

        if (this.descripcion === " " || this.descripcion === "") {
            this.errorMensaje = "Debe Ingresar Descripción...!";
            _error = true;
        }

        return _error;
    }

    onVer(data: KanbanCard) {
        console.log('data...', data);
        const ref = this.dialogService.open(CDetalleOportunidadComponent, {
            data: data.id,
            header: data.title,
            closeOnEscape: false,
            width: '35%'
        });
    }

    businessCase(data: KanbanCard) {
        this.visOportunidad = false;
        this.visBussines = true;
        this.codigoBC = data.id;
        /*const ref = this.dialogService.open(CBusinessOportunidadComponent, {
            data: data,
            header: "BUSINESS CASE - " + data.title,
            closeOnEscape: false,
            width: '80%'
        });
        ref.onClose.subscribe(() => { });*/
    }

    quote(data: KanbanCard) {
        this.visOportunidad = false;
        this.visQuote =  true;
        const {id, razonsocial, description, simbmoneda, startDate} = data;
        this.dataCT = {id, razonsocial, description, simbmoneda, startDate};
        /*const ref = this.dialogService.open(CCotizaOportunidadComponent, {
            data: data,
            header: "Quote - " + data.title,
            closeOnEscape: false,
            width: '80%'
        });*/
    }

    anexos(dato: any) {
        console.log("anexos : ", dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { codigoOportunidad: dato.id },
            header: 'Oportunidad - '.concat(dato.title),
            width: '40%',
            height: '50%',
            closeOnEscape: false,
            closable: true,
        });
        ref.onClose.subscribe(() => { });
    }

    getOportunidad(dato:boolean){
        this.visOportunidad = true;
        this.visBussines = false;
    }
}
