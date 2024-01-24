import { WorkBook } from './../../../../../../node_modules/xlsx/types/index.d';
import * as  XLSX  from 'xlsx';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesLocalStorage, mensajesSpinner } from '@constantes';
import { Cliente, CotizacionItem, Moneda, TipoDocumento } from '@interfaces';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogRef, DynamicDialogConfig, DialogService } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { MantenimientoService } from 'src/app/pages/mantenimiento/service/mantenimiento.service';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { OportunidadService } from '../service/oportunidad.service';
import { CItemCotizacionComponent } from '../c-item-cotizacion/c-item-cotizacion.component';
import { MessageService } from 'primeng/api';


@Component({
  selector: 'app-c-dato-cotizacion',
  templateUrl: './c-dato-cotizacion.component.html'
})
export class CDatoCotizacionComponent implements OnInit, OnDestroy {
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
  ) { }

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
      idrequerimiento: [{ value: 0, disabled: false }],
      idoportunidad: [{ value: null, disabled: false }],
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
      nrodocumentoadd: [{ value: null, disabled: false }],
      servicionombre: [{ value: '0', disabled: false }],

    })
  }

  getRegistro() {
    console.log("params dato: ", this.param);
    this.frmDatosCot.patchValue(this.param.data);
    this.idOportunidad = this.param.data.idoportunidad;
    this.idCotiza = this.param.data.idcotiza;
    console.log("params idCotiza: ", this.idCotiza);
    if (this.idCotiza > 0) {
        this.visibleDocument = false;
    }
    this.lstCotizacionItem = this.param.data['items'] && this.param.data['items'].length > 0 ? this.param.data.items : [];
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

  grabarCotizacion() {

    if (this.frmDatosCot.invalid) {
      console.log('formulario invalido...', this.frmDatosCot.invalid);
      return;
    }

    if (this.lstCotizacionItem.length == 0) {
        this.serviceSharedApp.messageToast({ severity: 'info', summary: 'Validación...', detail: "Debe Ingresar Items..." });
        return;
    }

    this.setSpinner(true);
    this.mensajeSpinner = mensajesSpinner.msjProcesando

    const cotizacion = {
      ...this.frmDatosCot.getRawValue(),
      idoportunidad: this.idOportunidad,
      idcotiza: this.idCotiza,
      items: this.lstCotizacionItem
    }

    const $procesarCotizacion = this.serviceOportunidad.procesarCotizacion(cotizacion)
      .subscribe({
        next: (rpta: any) => {
          this.setSpinner(false);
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
          this.setSpinner(false);
          console.error('error : ', err)
          this.serviceSharedApp.messageToast()
        },
        complete: () => { }
      });
    this.$listSubcription.push($procesarCotizacion);
  }

  getItem(data: any) {
    data.idcotiza = this.param.data.idcotiza;;
    console.log("getItem : ", data);
    const refItem = this.dialogService.open(CItemCotizacionComponent, {
      data: data,
      header: data.length == 0 ? "Nuevo Item" : "Editar Item - " + data.idcotizaitem,
      closeOnEscape: false,
      styleClass: 'testDialog',
      width: '40%',
      //height: '55%'
    });
    refItem.onClose.subscribe((rpta: any) => {
      //this.listarCotizaciones();
      //console.log("getItem modal : ", rpta);
      if (rpta != undefined) {
        console.log("getItem modal 01 : ", rpta.data);

        if (rpta.data.idcotizaitem > 0) {
          const _posAll: number = this.lstCotizacionItem.findIndex((x => x.idcotizaitem == rpta.data.idcotizaitem))
          if (_posAll != -1) {
            this.lstCotizacionItem.splice(_posAll, 1)
          }
        }
        this.lstCotizacionItem.push(rpta.data);

        //this.lstCotizacionItem = this.lstCotizacionItem;

        console.log("getItem this.lstCotizacionItem : ", this.lstCotizacionItem);

      }
    });
  }

  async eliminarItem(data: any) {
    console.log("getItem : ", data);

    const rpta = await this.serviceSharedApp.confirmDialog({ message: '¿Desea Eliminar Item ' + '<b>' + data.descripcion + '</b>' + '?' });
    if (!rpta) return;

    // if (data.idcotiza > 0) {
    //     const _posAll:number=this.lstCotizacionItem.findIndex((x=>x.idcotizaitem == data.idcotizaitem))
    //     if (_posAll != -1){
    //         this.lstCotizacionItem.splice(_posAll, 1)
    //       }
    // }
        if (data.idcotizaitem > 0) {
            const _posAll: number = this.lstCotizacionItem.findIndex((x => x.idcotizaitem == data.idcotizaitem))
            if (_posAll != -1) {
            this.lstCotizacionItem.splice(_posAll, 1)
            }
        }else{
            const _posAll: number = this.lstCotizacionItem.findIndex((x => x.idnvoitem == data.idnvoitem))
            if (_posAll != -1) {
            this.lstCotizacionItem.splice(_posAll, 1)
            }
        }
  }

  destroy() {
    this.refCtz.close();
  }

ReadExcel(event: any, fubauto: any){
    let file = event.files[0];
    let s_nombre = file.name.split('.').pop();

    if (s_nombre != "xlsx") {
        this.messageService.add({severity: 'info', summary: 'Info', detail: "Archivo Incorrecto..." });
        fubauto.clear();
        return;
    }

    let fileReader = new FileReader();
    fileReader.readAsBinaryString(file);

    fileReader.onload = (e) =>{
        var workBook = XLSX.read(fileReader.result,{type:'binary'});
        var sheetNames = workBook.SheetNames;
        this.ExcelData = XLSX.utils.sheet_to_json(workBook.Sheets[sheetNames[0]])
        console.log(this.ExcelData);

        this.ExcelData.forEach((item: any) => {
            this.lstCotizacionItem.push(item)
        });
        console.log( 'listaitems...' ,this.lstCotizacionItem);
    }
    fubauto.clear();
  }
}
