import { Component, OnDestroy, OnInit } from '@angular/core';
import { constantesApp, constantesLocalStorage } from '@constantes';
import { MessageService } from 'primeng/api';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { OportunidadService } from '../service/oportunidad.service';
import { CasoNegocio, CotizacionItem, Secciones } from '@interfaces';

@Component({
  selector: 'app-c-bc-opor',
  templateUrl: './c-bc-opor.component.html',
  styleUrls: ['./c-bc-opor.component.scss'],

})
export class CBusinessOportunidadComponent implements OnInit,OnDestroy {

    $listSubcription: Subscription[] = [];
    filteredProd: CotizacionItem[] = [];
    filteredProdAll: CotizacionItem[] = [];

    selectedProd!: number;
    selectedProdColor: string = "";
    selectedProdNom: string = "";

    lstCasoNegocio: CasoNegocio[] = [];
    lstSecciones: Secciones[] = [];

    lstCotizacionItem: any[] = [];
    cotizacionItemNew!: CotizacionItem;

    headCliente!: string;
    headDescrip!: string;
    headMoneda!: string;
    headFecha!: string;
    totalItems: number = 0;
    preVtaUnitario: any;
    preVtaTotal: any;
    preProfit: any;

    constructor(
        public ref: DynamicDialogRef,
        public config: DynamicDialogConfig,
        private oportunidadservice: OportunidadService,
        private messageService: MessageService
        ){}

    ngOnInit(): void {
        this.listarCasoNegocio(this.config.data.id);
    }

    listarCasoNegocio(idoportunidad : string){
        const $listarCasoNegocio = this.oportunidadservice.listarCasoNegocio(idoportunidad)
            .subscribe({
            next: (rpta:any) => {
                console.log('rpta', rpta);
                this.lstCasoNegocio = rpta;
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
            this.$listSubcription.push($listarCasoNegocio);
    }

    cargarFilterItems() {

        for (let i = 0; i < this.lstCasoNegocio.length; i++) {
            if (this.lstCasoNegocio[i].secciones.length > 0) {
                for (let y = 0; y < this.lstCasoNegocio[i].secciones.length; y++) {
                    this.lstSecciones.push(this.lstCasoNegocio[i].secciones[y]);
                }
            }
        }

        if (this.lstSecciones.length > 0) {
            this.selectedProd = this.lstSecciones[0].idtipoprod;
            this.selectedProdNom = this.lstSecciones[0].nomtipoproducto;
            this.selectedProdColor = this.lstSecciones[0].badgeColor;
            this.cargarItems(this.lstSecciones);
            this.cargarCabecera();
        }
    }

    cargarItems(lista: Secciones[]) {


        console.log('lista... ', lista);
        for (let x = 0; x < lista.length; x++) {
                if (lista[x].itemsQuote.length > 0) {
                    for (let y = 0; y < lista[x].itemsQuote.length; y++) {
                        this.lstCotizacionItem.push(lista[x].itemsQuote[y]);
                    }
                }
            }

        if (this.lstCotizacionItem.length > 0) {
            console.log('this.lstCotizacionItem... ', this.lstCotizacionItem);
            this.filteredProd = this.lstCotizacionItem.filter(item => item.idtipoprod === this.selectedProd);
            this.totalItems = this.filteredProd.length;
        }
    }

    cargarCabecera(){
        this.headCliente= this.lstCasoNegocio[0].razonsocial;
        this.headDescrip= this.lstCasoNegocio[0].descripcion;
        this.headMoneda= this.lstCasoNegocio[0].simbmoneda;
        this.headFecha= this.lstCasoNegocio[0].fecoportunidad;
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    itemsFilter(team: any) {
        this.selectedProd = team.idtipoprod;
        this.selectedProdNom = team.nomtipoproducto;
        this.selectedProdColor = team.badgeColor;
        this.filteredProd = this.lstCotizacionItem.filter(item => item.idtipoprod === this.selectedProd);
        this.totalItems = this.filteredProd.length;
    }

    destroy() {
        this.ref.close();
    }

    calcularMargen(event: any){
        console.log('event...', event);
        this.preVtaUnitario = (event.preciocosto /(1-(event.margen)/100)).toFixed(2);
        //console.log('this.preVtaUnitario...', this.preVtaUnitario);

        this.preVtaTotal = (event.cantidad * this.preVtaUnitario).toFixed(2);
        //console.log('this.preVtaTotal...', this.preVtaTotal);

        this.preProfit = (this.preVtaTotal - event.preciocostototal).toFixed(2);
        //console.log('this.preProfit...', this.preProfit);

        for (let i = 0; i < this.filteredProd.length; i++) {
            if (this.filteredProd[i].idcotizaitem == event.idcotizaitem) {
                this.filteredProd[i].margen = event.margen;
                this.filteredProd[i].precioventa = this.preVtaUnitario;
                this.filteredProd[i].preprofit = this.preProfit;

                this.filteredProdAll.push(this.filteredProd[i]);
            }
        }
        console.log('this.filteredProdAll...',this.filteredProdAll);
    }

    procesarQuoteItem(){
        const objeto = {
            itemsQuote: this.filteredProdAll,
            idusuario: constantesLocalStorage.idusuario
          }

          console.log('objeto...',objeto);
        const $guardarPerfil = this.oportunidadservice.procesarQuoteItem(objeto)
          .subscribe({
            next: (rpta: any) => {
                console.log('rpta...', rpta);
              //this.destroy();
            },
            error: (err) => {
                console.error('error : ',err)
                this.messageService.clear();
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: constantesApp._mensajes.msgErrorGenerico
                })
            },
            complete: () => { }
          });
        this.$listSubcription.push($guardarPerfil)
    }
}
