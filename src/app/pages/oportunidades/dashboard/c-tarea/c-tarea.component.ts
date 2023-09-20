import { Component, OnDestroy, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { constantesApp } from '@constantes';
import { UtilitariosService } from 'src/app/services/utilitarios.service';

@Component({
  selector: 'app-c-tarea',
  templateUrl: './c-tarea.component.html',
  styleUrls: ['./c-tarea.component.scss']
})
export class CTareaComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  frmDatos!: FormGroup;
  listaTareas:any[]=[];
  btnBuscar: boolean = false;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private dashboardService: DashboardService,
    private utilitariosService: UtilitariosService
  ) { }

  ngOnInit(): void {
    this.createFrm();
    this.getBuscar()
  }

  ngOnDestroy(): void {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  createFrm(){
    this.frmDatos = this.fb.group({
      fechaini: [
        {
          value: this.utilitariosService.obtenerFechaInicioMes(),
          disabled: false,
        },
      ],
      fechafin: [
        {
          value: this.utilitariosService.obtenerFechaFinMes(),
          disabled: false,
        },
      ],
      idusuario: [
        {
          value: 1,
          disabled: false,
        },
      ],
    })
  }

  getBuscar(){
    this.btnBuscar=true;
    const $listaTareas = this.dashboardService.listaTareas(this.frmDatos.getRawValue())
      .subscribe({
        next: (rpta:any) => {
            console.log('rpta listaTareas', rpta);
          this.listaTareas = rpta;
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
        complete:() => {
          this.btnBuscar=false;
        }
      });
    this.$listSubcription.push($listaTareas)
  }
}
