import { Component, OnDestroy, OnInit } from '@angular/core';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';

@Component({
  selector: 'app-c-detalle-opor',
  templateUrl: './m-detalle-opor.component.html',
  styleUrls: ['./m-detalle-opor.component.scss']


})
export class CDetalleOportunidadComponent implements OnInit,OnDestroy {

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

    constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig
    ){  }

    ngOnInit(): void {
    this.cargarData(this.config.data);
    }

    ngOnDestroy() { }

    cargarData(data:any){
        console.log('data...', data);
        this.desOportunidad = data.description;
        this.iniOportunidad = data.startDate;
        this.finOportunidad = data.dueDate;
        this.nomCliente = data.razonsocial;
        this.monto = data.monto;
        this.moneda = data.simbmoneda;
        this.members = data.assignees;
        this.tareas = data.taskList;
        this.adjuntos = data.adjuntos;
        this.tareastotal = data.taskList.length;
        this.memberstotal = data.assignees.length;
        this.adjuntostotal = data.adjuntos.length;
        this.nomCreador = data.nomcreador;
    }

    destroy() {
    this.ref.close();
    }

}
