
import { WorkBook } from './../../../../../../node_modules/xlsx/types/index.d';
import * as  XLSX  from 'xlsx';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesLocalStorage,  mensajesQuestion } from '@constantes';
import { Cliente, Contacto, CotizacionItem, Moneda, TipoDocumento } from '@interfaces';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogRef, DynamicDialogConfig, DialogService } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { MantenimientoService } from 'src/app/pages/mantenimiento/service/mantenimiento.service';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { OportunidadService } from '../service/oportunidad.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { KanbanService } from '../../kanban/service/kanban.service';

@Component({
  selector: 'app-c-dato-cotizacion-view',
  templateUrl: './c-dato-cotizacion-view.component.html',
  styleUrls: ['./c-dato-cotizacion-view.component.scss']
})
export class CDatoCotizacionViewComponent implements OnInit, OnDestroy {

    $listSubcription: Subscription[] = [];
    param: any;
    frmDatosCot!: FormGroup;
    lstCotizacionItem: CotizacionItem[] = [];
    lstProveedores: Cliente[] = [];
    lstMonedas: Moneda[] = [];
    lstTipoDocumento: TipoDocumento[] = [];

    idOportunidad: number = 0;
    idCotiza: number = 0;
    nrodocumentoadd: string = "";

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    ExcelData: any;
    i_valor: number = 2;
    visibleDocument: boolean = true;
    registerFormCliente: any = FormGroup;
    proveedorVisible: boolean = false;
    personaNatural: boolean = false;
    headerTitle: string = '';

    asignadosContacto: Contacto[] = [];
    filteredContac: Contacto[] = [];
    lstTotalcontacs: Contacto[] = [];
    registerFormContacto: any= FormGroup;
    submitted = false;
    IdContacto: number = 0;
    listaContacInicial: any = undefined;
    contacto: Contacto = {idcontacto: 0, idcliente:0, nombrecontacto: '', cargo: '',image:'', telefono:'', idcotiza:0 };
    montoTotal: number = 0;

    IdCliente: any;

  constructor(
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
    public refCtz: DynamicDialogRef,
    public config: DynamicDialogConfig,
    public dialogService: DialogService,
    private serviceSharedApp: SharedAppService,
    private serviceOportunidad: OportunidadService,
    private serviceUtilitario: UtilitariosService,
    private serviceMantenimiento: MantenimientoService,
    private messageService: MessageService,
    private kanbanService: KanbanService,
    private formBuilder: FormBuilder
  ) { }


  get formContacto() { return this.registerFormContacto.controls; }

  setSpinner(valor: boolean) {
    this.blockedDocument = valor;
  }

  ngOnInit(): void {
    this.param = this.config.data;
    this.createFrm();
    this.getRegistro();
    this.listaMonedas();
    this.listaProveedores();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  get formCot() { return this.frmDatosCot.controls; }

  createFrm() {
    this.frmDatosCot = this.fb.group({
      idcotiza: [{ value: this.param.data.idcotiza, disabled: true }],
      idrequerimiento: [{ value: 0, disabled: true }],
      idoportunidad: [{ value: null, disabled: true }],
      codtipodoc: [{ value: 'QTE', disabled: true }],
      fechaingreso: [{
        value: this.serviceUtilitario.obtenerFechaActual(),
        disabled: true,
      }],
      idproveedor: [{ value: 0, disabled: true }, [Validators.required]],
      idmoneda: [{ value: 0, disabled: true }, [Validators.required]],
      iduserreg: [{ value: 0, disabled: true }],
      fecreg: [{ value: new Date(), disabled: true }],
      tiempoentrega: [{ value: 0, disabled: true }],
      codformapago: [{ value: '0', disabled: true }],
      validezoferta: [{ value: 0, disabled: true }],
      lugarentrega: [{ value: '0', disabled: true }],
      observacion: [{ value: '...', disabled: true }],
      garantia: [{ value: 0, disabled: true }],
      nrodocumentoadd: [{ value: null, disabled: true }],
      servicionombre: [{ value: '0', disabled: true }],
      condicionescomerciales:[{value: '', disabled: true }]
    })
  }

  getRegistro() {
    console.log('this.param.idoportunidad', this.param.idoportunidad);
    this.frmDatosCot.patchValue(this.param.data);
    this.idOportunidad = this.param.idoportunidad;
    this.idCotiza = this.param.data.idcotiza;
    this.asignadosContacto = this.param.data.contactos;
    this.listaContacInicial= this.param.data.contactos;
    this.lstCotizacionItem = this.param.data['items'] && this.param.data['items'].length > 0 ? this.param.data.items : [];

    this.calcularTotales() ;
  }

  listaProveedores() {
    const objeto = {
      idrolpersona: 'PRO',
      idusuario: constantesLocalStorage.idusuario
    }

    console.log('listaProveedores', objeto);

    const $getClientes = this.serviceMantenimiento.ListaClientes(objeto).subscribe({
      next: (rpta: any) => {
        this.lstProveedores = rpta;
      },
      error: (err) => {
        this.serviceSharedApp.messageToast()
      },
      complete: () => { },
    });
    this.$listSubcription.push($getClientes);

  }

  listaMonedas() {
    const $listaMonedas = this.serviceOportunidad.obtenerMonedas().subscribe({
      next: (rpta: any) => {
        this.lstMonedas = rpta;
      },
      error: (err) => {
        this.serviceSharedApp.messageToast()
      },
      complete: () => {
      },
    });
    this.$listSubcription.push($listaMonedas);

  }

  destroy() {
    this.refCtz.close();
  }

getContactos(codigo: any) {
    //this.IdCliente= idcliente;
    this.kanbanService.obtenerContactos(codigo).subscribe({
        next: (rpta: any) => {
            console.log('getContactos',rpta);
        this.asignadosContacto = rpta;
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

filterContac(event: any) {
    let filtered: Contacto[] = [];
    let query = event.query;

    for (let i = 0; i < this.lstTotalcontacs.length; i++) {
        let contac = this.lstTotalcontacs[i];
        if (
            contac.nombrecontacto &&
            contac.nombrecontacto.toLowerCase().indexOf(query.toLowerCase()) == 0
        ) {
            filtered.push(contac);
        }
    }
    this.filteredContac = filtered;
}

calcularTotales() {
    console.log('this.filteredProd...', this.lstCotizacionItem);
    let totalpreventot = 0;

    for (let lstCotiza of this.lstCotizacionItem) {
        totalpreventot = totalpreventot + lstCotiza.preciocostototal;
    }

    this.montoTotal = totalpreventot;
}

}
