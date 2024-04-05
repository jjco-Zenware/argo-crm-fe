import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { mensajesQuestion, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { MessageService } from 'primeng/api';
import { Subscription } from 'rxjs/internal/Subscription';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { ListatareasService } from './service/listatareas.service';

@Component({
  selector: 'app-listatareas',
  templateUrl: './c-listatareas.component.html',
  styleUrls: ['./c-listatareas.component.scss'],
})

export class ListatareasComponent implements OnInit, OnDestroy{

    $listSubcription: Subscription[] = [];
    frmDatos!: FormGroup;
    listaTareas:any[]=[];
    btnBuscar: boolean = false;
    cols: any[] = [];

    blockedDocument: boolean = false;
    mensajeSpinner: string = "";


    constructor(
      private fb: FormBuilder,
      private messageService: MessageService,
      private listatareasService: ListatareasService,
      private utilitariosService: UtilitariosService
    ) { }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
        }

    ngOnInit(): void {
        this.createFrm();
        this.getBuscar()
         this.cols = [
            { field: 'text', header: 'Tareas' },
            { field: 'oportunidad', header: 'Oportunidad' },
            { field: 'cliente', header: 'Cliente' },
            { field: 'fechafin', header: 'Fecha' },
        ];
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
              value: constantesLocalStorage.idusuario,
              disabled: false,
            },
          ],
        })
      }

      getBuscar(){
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista

        this.btnBuscar=true;
        const $listaTareas = this.listatareasService.listaTareas(this.frmDatos.getRawValue())
          .subscribe({
            next: (rpta:any) => {
                this.setSpinner(false);
                console.log('rpta listaTareas', rpta);
              this.listaTareas = rpta;
            },
            error:(err)=>{
                this.setSpinner(false);
              console.error('error : ',err)
              this.messageService.clear();
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico
              })
            },
            complete:() => {
              this.btnBuscar=false;
              this.setSpinner(false);
            }
          });
        this.$listSubcription.push($listaTareas)
      }
}
