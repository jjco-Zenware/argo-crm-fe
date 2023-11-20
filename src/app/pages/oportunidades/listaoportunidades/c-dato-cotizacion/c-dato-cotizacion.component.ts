import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesLocalStorage } from '@constantes';
import { Cliente, CotizacionItem, Moneda } from '@interfaces';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogRef, DynamicDialogConfig, DialogService } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { MantenimientoService } from 'src/app/pages/mantenimiento/service/mantenimiento.service';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { OportunidadService } from '../service/oportunidad.service';
import { CItemCotizacionComponent } from '../c-item-cotizacion/c-item-cotizacion.component';

@Component({
  selector: 'app-c-dato-cotizacion',
  templateUrl: './c-dato-cotizacion.component.html',
  styleUrls: ['./c-dato-cotizacion.component.scss']
})
export class CDatoCotizacionComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  param: any;
  frmDatosCot!: FormGroup;
  //frmDatosItem: any = FormGroup;
  frmDatosItem!: FormGroup;
  lstCotizacionItem: CotizacionItem[] = [];
  //lstCotizacionItemNew: CotizacionItem[] = [];
  lstProveedores: Cliente[] = [];
  lstMonedas: Moneda[] = [];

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
  ) { }

  ngOnInit(): void {
    this.param = this.config.data;
    this.createFrm();
    this.getRegistro();
    this.listaMonedas();
    this.listaProveedores();
    /*******this.createFrm();
    //this.cargarCabecera(this.config.data);
    //this.listarCotizaciones(this.config.data.id);
    this.listaMonedas();
    this.listaProveedores();
    this.listarMarcas();
    this.listarTipoProducto();
    console.log(this.IA_data);****/////
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  get formCot() { return this.frmDatosCot.controls; }
  get formCotItem() { return this.frmDatosItem.controls; }

  createFrm() {
    this.frmDatosCot = this.fb.group({
      idcotiza: [{ value: 0, disabled: false }],
      idrequerimiento: [{ value: 0, disabled: false }],
      idoportunidad: [{ value: 0, disabled: false }],
      codtipodoc: [{ value: 'QTE', disabled: false }],
      fechaingreso: [{
        value: this.serviceUtilitario.obtenerFechaActual(),
        disabled: false,
      }],
      idproveedor: [{ value: 0, disabled: false }, [Validators.required]],
      idmoneda: [{ value: 0, disabled: false }, [Validators.required]],
      iduserreg: [{ value: 0, disabled: false }],
      fecreg: [{ value: new Date(), disabled: false }],
      tiempoentrega: [{ value: 0, disabled: false }],
      codformapago: [{ value: '0', disabled: false }],
      validezoferta: [{ value: 0, disabled: false }],
      lugarentrega: [{ value: '0', disabled: false }],
      observacion: [{ value: '...', disabled: false }],
      garantia: [{ value: 0, disabled: false }],
      nrodocumentoadd: [{ value: '0', disabled: false }],
      servicionombre: [{ value: '0', disabled: false }],
    })
  }

  getRegistro() {
    console.log("params : ", this.param);
    this.frmDatosCot.patchValue(this.param.data);
    this.lstCotizacionItem = this.param.data['items'] && this.param.data['items'].length > 0 ? this.param.data.items : []
  }

  listaProveedores() {
    const objeto = {
      idrolpersona: 'PRO',
      idusuario: constantesLocalStorage.idusuario
    }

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

  nvoItem() {
    /*this.submitted = false;
    this.frmDatosItem.reset();
    this.headerTitleItem = "Nuevo Item";
    this.nvoItemvisible = true;*/
  }

  editarItem(team: any) {
    //this.submitted = false;
    /*console.log('editItem...', team);
    this.frmDatosItem.reset(team);
    this.headerTitleItem = "Editar Item";
    this.nvoItemvisible = true;*/
  }


  grabarCotizacion() {
    debugger;
    //this.submittedCot = true;

    if (this.frmDatosCot.invalid) {
      console.log('formulario invalido...', this.frmDatosCot.invalid);
      return;
    }
    /*this.cotizacion = this.frmDatosCot.getRawValue();
    this.cotizacion.idoportunidad = this.idoportunidad;
    this.cotizacion.items = this.lstCotizacionItem;*/
    const cotizacion = {
      ...this.frmDatosCot.getRawValue(),
      idoportunidad: this.param.id,
      items: this.param.lstCotizacionItem
    }

    console.log('cotizacion...', cotizacion);

    const $procesarCotizacion = this.serviceOportunidad.procesarCotizacion(cotizacion)
      .subscribe({
        next: (rpta: any) => {
          console.log("rpta procesarCotizacion : ", rpta);
          if (rpta.procesoSwitch == 0) {
            this.destroy();
          }

          this.serviceSharedApp.messageToast({
            severity: rpta.procesoSwitch == 0 ? 'success' : 'error',
            summary: rpta.procesoSwitch == 0 ? 'Exito' : 'Info',
            detail: rpta.mensaje
          });
        },
        error: (err) => {
          console.error('error : ', err)
          this.serviceSharedApp.messageToast()
        },
        complete: () => { }
      });
    this.$listSubcription.push($procesarCotizacion);
  }


  getItem(data: any) {
    console.log("getItem : ", data);
    const refItem = this.dialogService.open(CItemCotizacionComponent, {
      data: data,
      header: data.length == 0 ? "Nuevo Item 01" : "Editar Item 00",
      closeOnEscape: false,
      width: '40%',
      height: '45%'
    });
    refItem.onClose.subscribe((rpta: any) => {
      //this.listarCotizaciones();
      console.log("getItem modal : ", rpta);
      console.log("getItem modal 01 : ", rpta.data);
      if (rpta != undefined) {
        this.lstCotizacionItem = [...this.lstCotizacionItem, rpta.data]
      }
    });
  }

  destroy() {
    this.refCtz.close();
  }
}
