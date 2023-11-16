import { Component, OnDestroy, OnInit } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { MessageService } from 'primeng/api';

import { Cliente, Cotizacion, CotizacionItem, Marca, Moneda, TipoProducto } from '@interfaces';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { OportunidadService } from '../service/oportunidad.service';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { MantenimientoService } from 'src/app/pages/mantenimiento/service/mantenimiento.service';

@Component({
  selector: 'app-c-ct-opor',
  templateUrl: './c-ct-opor.component.html'
})
export class CCotizaOportunidadComponent implements OnInit,OnDestroy {

    $listSubcription: Subscription[] = [];
    filteredTeamMembers: any = [];
    filteredCotizaItems: CotizacionItem[] = [];

    selectedCoti: any;
    nroCotizacion: string = 'Quote N° ';
    totalCoti: number=0;
    idoportunidad!: any;

    nvoItemvisible: boolean = false;
    cotizaVisible: boolean = false;
    headerTitleProducto!: string;
    headerTitleItem!: string;

    preVtaUnitario: any = 0;
    preVtaTotal: any = 0;
    preProfit: any = 0;

    headCliente!: string;
    headDescrip!: string;
    headMoneda!: string;
    headFecha!: string;

    lstMonedas: Moneda [] = [];
    lstMarcas: Marca [] = [];
    lstTipoProducto: TipoProducto [] = [];
    lstCotizacionItem: CotizacionItem[] = [];
    lstCotizacionItemNew: CotizacionItem[] = [];
    lstCotizacion: Cotizacion[] = [];
    lstProveedores: Cliente[] = [];


    frmDatosItem: any = FormGroup;
    frmDatosCot: any = FormGroup;
    submitted = false;
    submittedCot = false;
    cotizacion!: Cotizacion;
    cotizacionItem!: CotizacionItem;

    constructor(
        private messageService: MessageService,
        public ref: DynamicDialogRef,
        public config: DynamicDialogConfig,
        private oportunidadservice: OportunidadService,
        private fb: FormBuilder,
        private fbCot: FormBuilder,
        private utilitariosService: UtilitariosService,
        private mantenimientoService: MantenimientoService,
    )
    { }

    get formCot() { return this.frmDatosCot.controls; }
    get formCotItem() { return this.frmDatosItem.controls; }

    ngOnInit(): void {
        this.createFrmCot();
        this.createFrm();
        this.cargarCabecera(this.config.data);
        this.listarCotizaciones(this.config.data.id);
        this.listaMonedas();
        this.listaProveedores();
        this.listarMarcas();
        this.listarTipoProducto();
        console.log(this.config.data.id);
    }

    createFrmCot(){
        this.frmDatosCot = this.fbCot.group({
            idcotiza: [{ value: 0, disabled: false }],
            idrequerimiento: [{ value: 0, disabled: false }],
            idoportunidad: [{ value: 0, disabled: false }],
            codtipodoc: [{ value: 'QTE', disabled: false }],
            fechaingreso: [{
                value: this.utilitariosService.obtenerFechaActual(),
                disabled: false,
                }],
            //aprobar: [{ value: null, disabled: false }],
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

    createFrm(){
        this.frmDatosItem = this.fb.group({
            idtipoprod: [{ value: 0, disabled: false }, [Validators.required]],
            idprod: [{ value: 0, disabled: false }],
            idmarca: [{ value: 0, disabled: false }, [Validators.required]],
            descripcion: [{ value: null, disabled: false }, [Validators.required]],
            cantidad: [{ value: 1, disabled: false }, [Validators.required]],
            preciocosto: [{ value: 0, disabled: false }, [Validators.required]],
            preciocostototal: [{ value: null, disabled: true }],
            margen: [{ value: null, disabled: false }, [Validators.required]],
            precioventa: [{ value: null, disabled: true }],
            precioventatotal: [{ value: null, disabled: true }],
            preprofit: [{ value: null, disabled: true }],
            coditem: [{ value: '0', disabled: false }],
            codunidad: [{ value: 'UNID', disabled: false }],
        })
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
          this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
      }

    listarCotizaciones(idoportunidad : string){
        const $listarCotizaciones = this.oportunidadservice.listarCotizaciones(idoportunidad)
            .subscribe({
            next: (rpta:any) => {
                console.log('listarCotizaciones',rpta);
                this.lstCotizacion = rpta.cotizaciones;
                console.log('this.lstCotizacion',this.lstCotizacion);
                this.selectedCoti = this.lstCotizacion[0].idcotiza;
                this.cargarFilterItems();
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
            complete:() => {}
            });
            this.$listSubcription.push($listarCotizaciones);
    }

    cargarFilterItems() {
        this.totalCoti = this.lstCotizacion.length;

        for (let i = 0; i < this.lstCotizacion.length; i++) {
            if (this.lstCotizacion[i].items.length > 0) {
                for (let y = 0; y < this.lstCotizacion[i].items.length; y++) {
                    this.lstCotizacionItem.push(this.lstCotizacion[i].items[y]);
                }
            }
        }

        if (this.lstCotizacionItem.length > 0) {
            this.filteredCotizaItems = this.lstCotizacionItem.filter(item => item.idcotiza === this.selectedCoti);
        }
    }

    cotizaFilter(dato: any) {
        this.selectedCoti = dato.idcotiza;
        //this.selectedCoti = team.title;
        if (this.lstCotizacionItem.length > 0) {
              this.filteredCotizaItems = this.lstCotizacionItem.filter(item => item.idcotiza === dato.idcotiza)
        }
    }

    nvoCotizacion(){
        this.headerTitleProducto = "Nuevo Quote";
        this.lstCotizacionItemNew = [];
        this.cotizaVisible = true;
    }

    editCotizacion(dato: any){
        console.log('dato', dato);
        this.headerTitleProducto = "Editar Quote N° - " + dato.idcotiza;
        this.frmDatosCot.reset(dato);

        this.lstCotizacionItemNew = this.lstCotizacionItem.filter(item => item.idcotiza === dato.idcotiza)
        this.cotizaVisible = true;
    }

    nvoItem(){
        this.submitted = false;
        this.frmDatosItem.reset();
        this.headerTitleItem= "Nuevo Item";
        this.nvoItemvisible = true;
    }

    // editItem(team: any){
    //     this.submitted = false;
    //     console.log('editItem...', team);
    //     this.frmDatosItem.reset(team);
    //     this.headerTitleItem = "N° " + team.idcotizaitem + " - Editar Item";
    //     this.nvoItemvisible = true;
    // }

    editarItem(team: any){
        //this.submitted = false;
        console.log('editItem...', team);
        this.frmDatosItem.reset(team);
        this.headerTitleItem = "Editar Item";
        this.nvoItemvisible = true;
    }

    guardarItem(){
        console.log('frmDatosItem...', this.frmDatosItem.getRawValue());
        this.submitted = true;

        if (this.frmDatosItem.invalid) {
            console.log('invalid...', this.frmDatosItem.invalid);
            return;
        }

        this.cotizacionItem = this.frmDatosItem.getRawValue();
        this.cotizacionItem.idprod = 0;
        this.cotizacionItem.coditem ='0';
        this.cotizacionItem.codunidad ='UNID';

        this.lstCotizacionItemNew.push(this.cotizacionItem);

        console.log('lstCotizacionItemNew...', this.lstCotizacionItemNew);
        this.nvoItemvisible = false;
    }

    grabarCotizacion(){
        this.submittedCot = true;

        if (this.frmDatosCot.invalid) {
            console.log('formulario invalido...', this.frmDatosCot.invalid);
            return;
        }
        this.cotizacion = this.frmDatosCot.getRawValue();
        this.cotizacion.idoportunidad = this.idoportunidad;
        this.cotizacion.items = this.lstCotizacionItem;

        console.log('this.cotizacion...', this.cotizacion);

        const $procesarCotizacion = this.oportunidadservice.procesarCotizacion(this.cotizacion)
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta procesarCotizacion : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.cotizaVisible = false;
                        this.messageService.add({severity: 'success', detail: rpta.mensaje });
                        this.listarCotizaciones(this.idoportunidad);
                        }else{
                            this.messageService.add({severity: 'error', detail: rpta.mensaje });
                        }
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
                complete:() => {}
                });
                this.$listSubcription.push($procesarCotizacion);
    }

    listaProveedores() {
        const objeto = {
            idrolpersona: 'PRO',
            idusuario: constantesLocalStorage.idusuario
        }

        const $getClientes =  this.mantenimientoService.ListaClientes(objeto).subscribe({
            next: (rpta: any) => {
                console.info('getClientes : ', rpta);
                this.lstProveedores = rpta;
            },
            error: (err) => {
                console.info('error : ', err);
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico,
                });
            },
            complete: () => {},
            });
            this.$listSubcription.push($getClientes);

    }

    listaMonedas() {
        const $listaMonedas = this.oportunidadservice.obtenerMonedas().subscribe({
            next: (rpta: any) => {
            this.lstMonedas = rpta;
            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
        this.$listSubcription.push($listaMonedas);

    }

    listarMarcas() {
        const $listarMarcas = this.oportunidadservice.obtenerMarcas().subscribe({
            next: (rpta: any) => {
            this.lstMarcas = rpta;
            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
        this.$listSubcription.push($listarMarcas);

    }

    listarTipoProducto() {
        const $listarTipoProducto = this.oportunidadservice.obtenerTipoProducto().subscribe({
            next: (rpta: any) => {
            this.lstTipoProducto = rpta;
            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
        this.$listSubcription.push($listarTipoProducto);

    }

    calcularBCQ(event: any){
        if (event.value > 0) {
            const total = event.value * this.frmDatosItem.get('preciocosto').value;
            this.frmDatosItem.get('preciocostototal').setValue(total);
        }
        this.calculoTotal();
    }

    calcularBCPu(event: any){
        if (event.value > 0) {
            const total = event.value * this.frmDatosItem.get('cantidad').value;
            this.frmDatosItem.get('preciocostototal').setValue(total);
        }
        this.calculoTotal();
    }

    calcularMargen(event: any){
        this.frmDatosItem.get('margen').setValue(event.value)
        this.calculoTotal();
    }

    calculoTotal(){
         this.preVtaUnitario = (this.frmDatosItem.get('preciocosto').value / (1 - (this.frmDatosItem.get('margen').value/100))).toFixed(2);
         this.frmDatosItem.get('precioventa').setValue(this.preVtaUnitario);
         //console.log( 'this.preVtaUnitario',  this.preVtaUnitario);

         this.preVtaTotal = (this.frmDatosItem.get('cantidad').value  * this.frmDatosItem.get('precioventa').value).toFixed(2);
         this.frmDatosItem.get('precioventatotal').setValue(this.preVtaTotal);
         //console.log( 'this.preVtaTotal',  this.preVtaTotal);

         this.preProfit = (this.frmDatosItem.get('precioventatotal').value - this.frmDatosItem.get('preciocostototal').value).toFixed(2);
         this.frmDatosItem.get('preprofit').setValue(this.preProfit);
         //console.log( 'this.preProfit',  this.preProfit);
    }

    destroy() {
    this.ref.close();
    }

    cargarCabecera(data: any){
        this.headCliente= data.razonsocial;
        this.headDescrip=data.description;
        this.headMoneda= data.simbmoneda;
        this.headFecha= data.startDate;
        this.idoportunidad = data.id;
    }

}
