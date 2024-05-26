import { Component } from '@angular/core';
import { SharedAppService } from '@sharedAppService';
import { OportunidadService } from '../service/oportunidad.service';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { KanbanCard } from '@interfaces';
import { constantesLocalStorage } from '@constantes';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-modal-exc-transac',
  templateUrl: './modal-exc-transac.component.html',
  styleUrls: ['./modal-exc-transac.component.scss']
})
export class CModalExcTransacComponent {

  $listSubcription: Subscription[] = [];

    _transaccion: any;
    oportunidad!: KanbanCard;

    headerTitleAccion!: string;
    btnTitleAccion!: string;
    btnIdAccion!: number;
    errorMensaje: string = "";
    descripcion: string = "";
    btnIconAccion!: string;
    btnColor!: string;

    fecFirma: string = "";
    fecHardware: string = "";
    fecSoftware: string = "";
    fecServicios: string = "";
    fecCapacitacion: string = "";
    fecOtros: string = "";

    tipoproducto: any;

    harvisible: boolean = false;
    sofvisible: boolean = false;
    servisible: boolean = false;
    capvisible: boolean = false;
    otrvisible: boolean = false;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private oportunidadService: OportunidadService,
    public refDatoItem: DynamicDialogRef,
    private serviceSharedApp: SharedAppService
    ){  }

    ngOnInit(): void {
      //this.oportunidad.idnotifica = 0;
      console.log(this.config.data);
      this.oportunidad = this.config.data;
      this._transaccion = this.config.data.acciones.filter((x: { idtrx: any; })=>x.idtrx === this.config.data.idtrx);
      this.cargarData();
    }

    cargarData(){
      this.headerTitleAccion = this._transaccion[0].nomtrx;
      this.btnTitleAccion = this._transaccion[0].nomtrxbtn;
      this.btnIdAccion = this._transaccion[0].idtrx;
      this.btnIconAccion = this._transaccion[0].icono;
      this.btnColor = this._transaccion[0].clasebtn;
      this.tipoproducto = this.oportunidad.tipoproducto;
     
      if (this._transaccion[0].idtrx === 104 ) {
          this.tipoproducto.forEach((item: any) => {
              switch (item.nomtipoproducto) {
                  case "HARDWARE":
                      this.harvisible = true;
                  break;
                  case "SOFTWARE":
                      this.sofvisible = true;
                  break;
                  case "SERVICIOS":
                      this.servisible = true;
                  break;
                  case "CAPACITACION":
                      this.capvisible = true;
                  break;
                  case "OTROS":
                      this.otrvisible = true;
                  break;
              }
          });
      }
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
          idoportunidad: this.oportunidad.id,
          idnotifica: this.oportunidad.idnotifica
      }

      const $procesarTrx = this.oportunidadService.procesarTrx(objeto).subscribe({
          next: (rpta: any) => {
              console.log('prcReunion', rpta);
              if (rpta.procesoSwitch === 0) {
                  console.log('entro procesoSwitch....');
                  this.cerrar(objeto)
              }

              this.serviceSharedApp.messageToast({
                  severity: rpta.procesoSwitch === "0" ? 'success' : 'info',
                  summary: rpta.procesoSwitch === "0" ? 'Exito' : 'Validación...!',
                  detail: rpta.mensaje
              });
          },
          error: (err) => {
              console.error('error : ', err);
              this.serviceSharedApp.messageToast();
          },
          complete: () => {},
      });
      this.$listSubcription.push($procesarTrx)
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

cerrar(data:any) {
  this.refDatoItem.close({data});
}

}
