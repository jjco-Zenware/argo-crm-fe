import { Component, OnDestroy, OnInit } from '@angular/core';
import { CasoNegocio, CotizacionItem, Secciones } from '@interfaces';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { OportunidadService } from '../service/oportunidad.service';
import { Subscription } from 'rxjs';
import { SharedAppService } from '@sharedAppService';
import { constantesLocalStorage } from '@constantes';

@Component({
  selector: 'app-c-detalle-opor',
  templateUrl: './m-detalle-opor.component.html',
  styleUrls: ['./m-detalle-opor.component.scss']


})
export class CDetalleOportunidadComponent implements OnInit,OnDestroy {

    $listSubcription: Subscription[] = [];
    lstSecciones: Secciones[] = [];
    lstCotizacionItem: CotizacionItem[] = [];

    headerTitle: any;
    desOportunidad: any;
    iniOportunidad: any;
    finOportunidad: any;
    nomCliente: any;
    monto: any;
    moneda: any;
    members: any;
    tareas: any;
    adjuntos: any;
    tareastotal: number = 0;
    memberstotal: number = 0;
    adjuntostotal: number = 0;
    nomCreador: any;

    titleTabla:string='';
    filteredProd!: CotizacionItem[];
    lstCasoNegocio: CasoNegocio[] = [];

    totalPrecioventatotal!: number;
    totalPreprofit!: number;
    totalPreciocosto!:  number;
    totalPreciocostototal!: number;
    totalPrecioventa!: number;

    blockedDocument: boolean = false;
    mensajeSpinner: string = "Cargando...";
    constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private serviceOportunidad: OportunidadService,
    private serviceSharedApp: SharedAppService


    ){  }

    ngOnInit(): void {
    this.cargarData(this.config.data);
    this.listarCasoNegocio();
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnDestroy() { }

    cargarData(data:any){
        console.log('data...', data);
        this.desOportunidad = data.description;
        this.iniOportunidad = data.startDate;
        this.finOportunidad = data.dueDate;
        this.nomCliente = data.razonsocial;
        this.monto = data.monto;
        this.moneda = data.nommoneda;
        this.members = data.assignees;
        this.tareas = data.taskList;
        this.adjuntos = data.adjuntos;
        this.tareastotal = data.nrotareas;
        this.memberstotal = data.nroasignados;
        this.adjuntostotal = data.nroadjuntos;
        this.nomCreador = data.nomcreador;
    }

    destroy() {
    this.ref.close();
    }

    listarCasoNegocio() {
        this.setSpinner(true);
        this.lstCasoNegocio =[];
        this.filteredProd = [];

        const objeto ={
          idoportunidad: this.config.data.id,
          idusuario: constantesLocalStorage.idusuario,
        }

        const $listarCasoNegocio = this.serviceOportunidad.listarCasoNegocio(objeto)
          .subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                //console.log('lstCasoNegocio', rpta);
              this.lstCasoNegocio = rpta;
              this.cargarFilterItems();
            },
            error: (err) => {
              this.serviceSharedApp.messageToast()
            },
            complete: () => {

            }
          });
        this.$listSubcription.push($listarCasoNegocio);
      }

      cargarFilterItems() {

        for (let i = 0; i < this.lstCasoNegocio.length; i++) {
          this.lstCasoNegocio[i].secciones.forEach((item) => {
            this.lstSecciones.push({ ...item })
          });
        }

        if (this.lstSecciones.length > 0) {
          this.cargarItems(this.lstSecciones);
        }
      }

      cargarItems(lista: Secciones[]) {
        for (let x = 0; x < lista.length; x++) {
          lista[x].itemsQuote.forEach((item) => {
            this.lstCotizacionItem.push({...item})
          });
        }

        if (this.lstCotizacionItem.length > 0) {
            console.log('this.lstCotizacionItem', this.lstCotizacionItem);
            this.filteredProd = this.lstCotizacionItem;
            this.calcularTotales();
          }

        this.titleTabla = this.lstSecciones[0].nomtipoproducto.concat('( ',this.filteredProd.length.toString(),')')

      }
      calcularTotales() {
        console.log('this.filteredProd...', this.filteredProd);
        let totalpreventot = 0;
        let totalprofit = 0;
        let totalprecosto = 0;
        let totalprecostotot = 0;
        let totalpreve = 0;

        for (let lstCotiza of this.filteredProd) {
            totalpreventot = totalpreventot + lstCotiza.precioventatotal;
            totalprofit = totalprofit + lstCotiza.preprofit;
            totalprecosto = totalprecosto + lstCotiza.preciocosto;
            totalprecostotot = totalprecostotot + lstCotiza.preciocostototal;
            totalpreve = totalpreve +lstCotiza.precioventa;
        }

        this.totalPrecioventatotal = totalpreventot;
        this.totalPreprofit = totalprofit;
        this.totalPreciocosto = totalprecosto;
        this.totalPreciocostototal = totalprecostotot;
        this.totalPrecioventa = totalpreve;
    }

    calcularPreciocosto(id: number) {
        let total = 0;

        if (this.filteredProd) {
            for (let lstTipiProd of this.filteredProd) {
                if (lstTipiProd.idtipoprod === id) {
                    total = total + lstTipiProd.preciocosto;
                }
            }
        }

        return total;
    }

    calcularPreciocostoTotal(id: number) {
        let total = 0;

        if (this.filteredProd) {
            for (let lstTipiProd of this.filteredProd) {
                if (lstTipiProd.idtipoprod === id) {
                    total = total + lstTipiProd.preciocostototal;
                }
            }
        }

        return total;
    }

    calcularPrecioVenta(id: number) {
        let total = 0;

        if (this.filteredProd) {
            for (let lstTipiProd of this.filteredProd) {
                if (lstTipiProd.idtipoprod === id) {
                    total = total + lstTipiProd.precioventa;
                }
            }
        }

        return total;
    }

    calcularPrecioVentaTotal(id: number) {
        let total = 0;

        if (this.filteredProd) {
            for (let lstTipiProd of this.filteredProd) {
                if (lstTipiProd.idtipoprod === id) {
                    total = total + lstTipiProd.precioventatotal;
                }
            }
        }

        return total;
    }

    calcularProfit(id: number) {
        let total = 0;

        if (this.filteredProd) {
            for (let lstTipiProd of this.filteredProd) {
                if (lstTipiProd.idtipoprod === id) {
                    total = total + lstTipiProd.preprofit;
                }
            }
        }

        return total;
    }

    getSeverity(status: any) {
        switch (status) {
            case 'COMPLETADO':
                return 'success';
            case 'PENDIENTE':
                return 'info';
            case 'VENCIDO':
                return 'danger';
            default:
                return 'info';
        }
    }
}
