import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { KanbanList } from '@interfaces';
import { constantesApp, constantesLocalStorage, mensajesSpinner } from '@constantes';
import { ListaKanbanService } from '../service/listakanban.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-c-kanbanestados',
  templateUrl: './c-kanbanestados.component.html'
})

export class CKanbanestadosComponent {

    $listSubcription: Subscription[] = [];
    listaKanban: KanbanList[] = [];
    position: string = 'top';
    headerTitle: any;
    modalvisible: boolean = false;
    registerForm:any= FormGroup;
    submitted = false;
    data: any;
    listId:any;
    blockedDocument: boolean = false;
    mensajeSpinner: string = "";

    constructor(
      public dialogService: DialogService,
      private listaKanbanService: ListaKanbanService,
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      private fb: FormBuilder,
    ) {
        this.getListakanban();
     }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
    }

    ngOnInit(): void {
        //Agregar validaciones de formulario
        this.registerForm = this.fb.group({
            title: ['', [Validators.required]],
            nroorden: ['', [Validators.required]],
            });
      }

    get f() { return this.registerForm.controls; }

    getRegistro()  {
        this.submitted = false;
        this.registerForm.reset();
        this.headerTitle= 'Nuevo Registro' ;
        this.modalvisible = true;
    }

    getListakanban(){
        this.setSpinner(true);
        this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
        const $getListakanban = this.listaKanbanService.ListaKanban()
            .subscribe({
                next: (rpta:any) => {
                    console.log("rpta getListakanban : ", rpta);
                    this.listaKanban = rpta;
                    this.setSpinner(false);
                },
                error:(err)=>{
                    console.error('error : ',err);
                    this.setSpinner(false);
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => { }
            });
            this.$listSubcription.push($getListakanban);

    }

    deleteKanban(data:any,state:number) {
        this.confirmationService.confirm({
          key: 'confirm1',
          message: '¿Está seguro de eliminar el registro?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation-triangle',
          accept: () => {
            this.messageService.add({severity: 'success', detail: "Operación exitosa" });
          },
        });
      }

    EditarKanban(data: any)  {
    this.registerForm.reset();
        console.log('EditarKanban...', data);
        this.headerTitle = data.title ;
        this.listId = data.listId;
            this.registerForm.get('title').setValue(data.title);
            this.registerForm.get('nroorden').setValue(data.nroorden);
        this.modalvisible = true;
    }

    guardar() {
        this.submitted = true;
        // deténgase aquí si el formulario no es válido
        if (this.registerForm.invalid) {
            return;
        }
        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            this.mensajeSpinner = mensajesSpinner.msjGuardar;
            const objeto = {
                idlista: this.listId,
                idusuario: constantesLocalStorage.idusuario,
                idtipoflujo: 1,
                nomlista: this.registerForm.get('title')?.value.toString(),
                nroorden: this.registerForm.get('nroorden')?.value ?? 0,
            }

            const $guardar = this.listaKanbanService.updateKanban(objeto)
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta updateKanban : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.modalvisible = false;
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        this.getListakanban();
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
                this.$listSubcription.push($guardar);

        }
    }
}
