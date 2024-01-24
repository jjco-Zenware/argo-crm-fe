import { Component, OnDestroy, OnInit } from '@angular/core';
import {  Assignees, Hora, Integrante } from '@interfaces';
import { SharedAppService } from '@sharedAppService';
import { Subscription } from 'rxjs';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { DashboardService } from '../dashboard.service';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { constantesLocalStorage, mensajesSpinner, respuestaProceso } from '@constantes';

@Component({
  selector: 'app-c-dato-reunion',
  templateUrl: './c-dato-reunion.component.html',
  styleUrls: ['./c-dato-reunion.component.scss']
})
export class CDatoReunionComponent implements OnInit, OnDestroy {



  $listSubcription: Subscription[] = [];
  data: any;
  blockedDocument: boolean = false;
  mensajeSpinner: string = "";

  assignees: Assignees[] = [];
  headerTitle: any;
  modalvisible: boolean = false;
  horas: Hora[] = [];
  horasFin: Hora[] = [];
  fechaIni: any;
  fechaFin: any;
  filteredAssignees: Assignees[] = [];
  descripcion: string = " ";
  titulo: string = '';
  horaInicio!: string;
  horaFinal!: string;
  integrantes: Integrante[] = [];
  errorMensaje: string = '';


  constructor(
    private serviceDashboard: DashboardService,
    private utilitariosService: UtilitariosService,
    private serviceSharedApp: SharedAppService,
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,) { }

  ngOnInit(): void {
    this.data = this.config.data;
    this.listaAsignados();
    this.cargarHoras();
    this.cargarFechas();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }


  listaAsignados() {
    const $obtenerUsuarios = this.serviceDashboard.obtenerUsuarios().subscribe({
      next: (rpta: any) => {
        this.assignees = rpta;
      },
      error: (err) => {
        this.serviceSharedApp.messageToast();
      },
      complete: () => {
      },
    });
    this.$listSubcription.push($obtenerUsuarios)
  }

  cargarHoras() {
    const arrHoras = [];
    for (let i = 0; i <= 49; i++) {
      const hora = Math.floor(i / 2);
      const minuto = i % 2 === 0 ? '00' : '30';
      const tiempo = `${hora.toString().padStart(2, '0')}:${minuto}`;
      arrHoras.push({ name: tiempo });
    }
    this.horas = [...arrHoras];
    this.horasFin = [...arrHoras];
  }

  cargarFechas() {
    this.fechaIni = this.utilitariosService.obtenerFechaActualFormat();
    this.fechaFin = this.utilitariosService.obtenerFechaActualFormat();
  }

  filterAssignees(event: any) {
    let filtered: Assignees[] = [];
    let query = event.query;

    for (let i = 0; i < this.assignees.length; i++) {
      let assignee = this.assignees[i];
      if (
        assignee.name &&
        assignee.name.toLowerCase().indexOf(query.toLowerCase()) == 0
      ) {
        filtered.push(assignee);
      }
    }

    this.filteredAssignees = filtered;
  }

  validarDatos(): boolean {
    console.log('this.titulo...', this.titulo);
    let _error = false;
    this.errorMensaje = "";

    if (this.titulo === " " || this.titulo === "") {
      this.errorMensaje = "Debe Ingresar Titulo...!";
      _error = true;
    }

    if (!_error && (this.horaInicio == this.horaFinal)) {
      this.errorMensaje = "El Rango de hora no es...!";
      _error = true;
    }

    if (!_error && this.filteredAssignees?.length === 0) {
      this.errorMensaje = "Debe Ingresar Integrantes...!";
      _error = true;
    }

    if (!_error && (this.descripcion === "" || this.descripcion === " ")) {
      this.errorMensaje = "Debe Ingresar Descripción...!";
      _error = true;
    }

    return _error;
  }

  async grabarReunion() {
    if (this.validarDatos()) {
      this.serviceSharedApp.messageToast({ severity: 'info', summary: 'Validación...', detail: this.errorMensaje });
      return;
    }

    const rpta = await this.serviceSharedApp.confirmDialog({message: '¿Desea crear la reunion?'});

    if (!rpta) return;
    this.setSpinner(true);
    this.mensajeSpinner = mensajesSpinner.msjGuardar;

    const objeto = {
      idreunion: 0,
      idorganizador: constantesLocalStorage.idusuario,
      titulo: this.titulo,
      descripcion: this.descripcion,
      s_fechaini: this.utilitariosService.formatFecha(this.fechaIni),
      s_horaini: this.horaInicio,
      s_fechafin: this.utilitariosService.formatFecha(this.fechaFin),
      s_horafin: this.horaFinal,
      integrantes: this.integrantes,
      indvig: true,
      estado: ""
    }
    console.log('parametros reunion', objeto);

    const $prcReunion = this.serviceDashboard.prcReunion(objeto).subscribe({
      next: (rpta: any) => {
        this.setSpinner(false);
        this.serviceSharedApp.messageToast({
          severity: rpta.procesoSwitch == respuestaProceso.ConExito ? 'success' : 'error',
          summary:rpta.procesoSwitch == respuestaProceso.ConExito ? 'Exito' : 'Info',
          detail: rpta.mensaje
        });
        this.destroy();
      },
      error: (err) => {
        this.setSpinner(false);
        this.serviceSharedApp.messageToast();
      },
      complete: () => { },
    });
    this.$listSubcription.push($prcReunion)
  }

  setSpinner(valor: boolean) {
    this.blockedDocument = valor;
  }

  destroy() {
    this.ref.close();
  }
}
