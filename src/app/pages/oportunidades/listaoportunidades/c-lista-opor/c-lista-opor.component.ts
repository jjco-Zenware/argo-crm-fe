import { Component, OnInit, Input, ChangeDetectionStrategy, ViewChild, OnDestroy } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { KanbanCard } from '@interfaces';
import { Menu } from 'primeng/menu';
import { constantesLocalStorage } from '@constantes';
import { OportunidadService } from '../service/oportunidad.service';
import { CDetalleOportunidadComponent } from '../modal-oportunidad/m-detalle-opor.component';
import { DialogService } from 'primeng/dynamicdialog';
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { CListadoFileComponent } from '../c-listado-file/c-listado-file.component';

@Component({
    selector: 'app-lista-opor',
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
    events: any;

    constructor(
        private serviceSharedApp: SharedAppService,
        private oportunidadService: OportunidadService,
        public dialogService: DialogService,
    ) { }

    ngOnInit(): void {
        this.events = [
            {status: 'Lead', date: '15/10/2020 10:30', icon: 'pi pi-car', color: '#9C27B0'},
            {status: 'Pipeline', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7'},
            {status: 'Upside', date: '15/10/2020 16:15', icon: 'pi pi-megaphone', color: '#27ECCB'},
            {status: 'Strong', date: '16/10/2020 10:00', icon: 'pi pi-briefcase', color: '#607D8B'},
            {status: 'Commit', date: '15/10/2020 16:15', icon: 'pi pi-check', color: '#FF9800'},
            {status: 'Won', date: '15/10/2020 16:15', icon: 'pi pi-check-circle', color: '#1BA436'},
            {status: 'Lost', date: '15/10/2020 16:15', icon: 'pi pi-times-circle', color: '#F32905'},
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
                    detail: rpta.mensaje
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
            data: data,
            header: 'N° ' + data.id +' - '+ data.title,
            closeOnEscape: false,
            width: '40%'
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

        const {id, razonsocial, description, simbmoneda, startDate} = data;
        this.dataCT = {id, razonsocial, description, simbmoneda, startDate};
    }

    anexos(dato: any) {
        console.log("anexos : ", dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { codigoOportunidad: dato.id },
            //header: 'Oportunidad - '.concat(dato.title),
            header: dato.title,
            //width: '40%',
            //height: '50%',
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
