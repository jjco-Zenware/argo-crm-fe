import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { OportunidadService } from '../service/oportunidad.service';
import { CotizacionItem, Cotizacion } from '@interfaces';
import { DynamicDialogRef, DynamicDialogConfig, DialogService } from 'primeng/dynamicdialog';
import { CDatoCotizacionComponent } from '../c-dato-cotizacion/c-dato-cotizacion.component';

@Component({
  selector: 'app-c-cotizacion',
  templateUrl: './c-cotizacion.component.html',
  styleUrls: ['./c-cotizacion.component.scss']
})
export class CCotizacionComponent implements OnInit, OnChanges, OnDestroy {
  @Input() IA_data: any;
  @Output() OB_back = new EventEmitter<boolean>();
  $listSubcription: Subscription[] = [];

  filteredTeamMembers: any = [];
  filteredCotizaItems: CotizacionItem[] = [];
  selectedCoti: any;
  nroCotizacion: string = 'Quote N° ';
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
  lstCotizacionItem: CotizacionItem[] = [];
  lstCotizacion: Cotizacion[] = [];
  submitted = false;
  submittedCot = false;
  cotizacion!: Cotizacion;
  cotizacionItem!: CotizacionItem;
  titleQuote: string = '';

  constructor(
    private cdr: ChangeDetectorRef,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    public dialogService: DialogService,
    private serviceSharedApp: SharedAppService,
    private serviceOportunidad: OportunidadService,
  ) { }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['IA_data']) {
      this.cargarCabecera();
      this.listarCotizaciones();
    }
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  getBack() {
    this.OB_back.emit(true);
  }

  cargarCabecera() {
    this.headCliente = this.IA_data.razonsocial;
    this.headDescrip = this.IA_data.description;
    this.headMoneda = this.IA_data.simbmoneda;
    this.headFecha = this.IA_data.startDate;
    this.idoportunidad = this.IA_data.id;
  }

  listarCotizaciones() {
    this.lstCotizacion = [];
    this.lstCotizacionItem = [];
    this.filteredCotizaItems = [];
    const $listarCotizaciones = this.serviceOportunidad.listarCotizaciones(this.IA_data.id)
      .subscribe({
        next: (rpta: any) => {
          this.lstCotizacion = rpta.cotizaciones;
          this.selectedCoti = this.lstCotizacion[0].idcotiza;
          this.cargarFilterItems();
        },
        error: (err) => {
          console.error('error : ', err)
          this.serviceSharedApp.messageToast()
        },
        complete: () => { }
      });
    this.$listSubcription.push($listarCotizaciones);
  }

  cargarFilterItems() {
    for (let i = 0; i < this.lstCotizacion.length; i++) {
      if (this.lstCotizacion[i].items && this.lstCotizacion[i].items.length > 0) {
        for (let y = 0; y < this.lstCotizacion[i].items.length; y++) {
          this.lstCotizacionItem.push(this.lstCotizacion[i].items[y]);
        }
      }
    }

    if (this.lstCotizacionItem.length > 0) {
      this.filteredCotizaItems = this.lstCotizacionItem.filter(item => item.idcotiza === this.selectedCoti);
    }
    this.titleQuote = this.lstCotizacion.length.toString().concat(' Items')
    this.cdr.detectChanges();
  }

  cotizaFilter(dato: any) {
    this.selectedCoti = dato.idcotiza;
    if (this.lstCotizacionItem.length > 0) {
      this.filteredCotizaItems = this.lstCotizacionItem.filter(item => item.idcotiza === dato.idcotiza)
    }
  }

  getCotizacion(data: any) {
    const objeto = {
      data,
      lstCotizacionItem: this.lstCotizacionItem
    }
    const ref = this.dialogService.open(CDatoCotizacionComponent, {
      data: objeto,
      header: data.length == 0 ? "Nuevo Quote" : "Editar Quote N° - " + data.idcotiza,
      closeOnEscape: false,
      width: '50%',
      height: '60%'
    });
    ref.onClose.subscribe(() => {
      this.listarCotizaciones();
    });
  }
}
