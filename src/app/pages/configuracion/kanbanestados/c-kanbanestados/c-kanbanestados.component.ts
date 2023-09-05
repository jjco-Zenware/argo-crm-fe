import { Component } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService } from 'primeng/dynamicdialog';

import { KanbanList } from '@interfaces';
import { constantesApp } from '@constantes';
import { ListaKanbanService } from '../service/listakanban.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-c-kanbanestados',
  templateUrl: './c-kanbanestados.component.html'
})

export class CKanbanestadosComponent {

    listaKanban: KanbanList[] = [];
    position: string = 'top';

    headerTitle: any;
    modalvisible: boolean = false;
    registerForm:any= FormGroup;
    submitted = false;
    data: any;
    listId:any;

    errorKanban: Boolean = false;
    errorOrden: Boolean = false;

    isEditar: boolean = true;

    constructor(
      public dialogService: DialogService,
      private listaKanbanService: ListaKanbanService,
      private messageService: MessageService,
      private confirmationService: ConfirmationService,
      private fb: FormBuilder,
    ) {
        this.getListakanban();
     }

    ngOnInit(): void {
        //this.createFrm();
        //Agregar validaciones de formulario
        this.registerForm = this.fb.group({
            title: ['', [Validators.required]],
            nroorden: ['', [Validators.required]],
            });
      }

      get f() { return this.registerForm.controls; }

    //createFrm() {
    //     this.registerForm = this.fb.group({
    //       title: new FormControl( this.data.title, [Validators.required]),
    //       nroorden:  new FormControl( this.data.nroorden, [Validators.required])
    //     });
    //   }

    getRegistro()  {
        this.submitted = false;
        this.registerForm.reset();
        this.headerTitle= 'Nuevo Registro' ;
        this.modalvisible = true;
    }

    getListakanban(){
        this.listaKanbanService.ListaKanban()
            .subscribe({
                next: (rpta:any) => {
                    console.log("rpta getListakanban : ", rpta);
                    this.listaKanban = rpta;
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
                complete:() => { }
            });
    }

    deleteKanban(data:any,state:number) {
        this.confirmationService.confirm({
          key: 'confirm1',
          message: '¿Está seguro de eliminar el registro?',
          header: 'Confirmación',
          icon: 'pi pi-exclamation-triangle',
          accept: () => {
            this.messageService.add({severity: 'error', summary: 'Error Message', detail: 'okokooko' });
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
    // const ref = this.dialogService.open(CKanbanestadoDatoComponent, {
    //   data: {
    //     listId: data.listId,
    //     idusuario: 1,
    //     idtipoflujo: 1,
    //     title: data.title,
    //     nroorden: data.nroorden
    //   },
    //   header: 'Editar Kanban - ' + data.title,
    //   width: '30%',
    //   closable: true,
    //   closeOnEscape: false
    // });

    // ref.onClose.subscribe((rpta: any) => {
    //   console.log("alianza modal : ", rpta)
    //   if (rpta)
    //   {
    //     this.messageService.add({
    //       severity: rpta.severity,
    //       detail: rpta.detail
    //     });
    //     lbProceso = true;
    //     this.getData() ;
    //   }
    // });
  }

  guardar() {
    this.submitted = true;
    //console.log('lista antes', this.formValue.contactos);
    // deténgase aquí si el formulario no es válido
    if (this.registerForm.invalid) {
        return;
    }
    //Verdadero si todos los campos están llenos
    if(this.submitted)
    {
        const objeto = {
            idlista: this.listId,
            idusuario: 1,
            idtipoflujo: 1,
            nomlista: this.registerForm.get('title')?.value.toString(),
            nroorden: this.registerForm.get('nroorden')?.value ?? 0,
        }

        this.listaKanbanService.updateKanban(objeto)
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
                complete:() => {

                    }
            });
    }

    // console.log('guardando...');
    // let orden = this.registerForm.get('nroorden')?.value ;
    // console.log('orden...', orden);
    // if (!this.validar()) {
    //       const objeto = {
    //           idlista: this.listId,
    //           idusuario: 1,
    //           idtipoflujo: 1,
    //           nomlista: this.registerForm.get('title')?.value.toString(),
    //           nroorden: this.registerForm.get('nroorden')?.value ?? 0,
    //       }

    //       this.listaKanbanService.updateKanban(objeto)
    //           .subscribe({
    //               next: (rpta:any) => {
    //                   console.log("rpta updateKanban : ", rpta);
    //                   this.listaKanban = rpta;
    //                   if (rpta.procesoSwitch == 0){
    //                       console.log("rpta entro : ", rpta.procesoSwitch);

    //                      }
    //               },
    //               error:(err)=>{
    //                   console.error('error : ',err)
    //                   this.messageService.clear();
    //                   this.messageService.add({
    //                       severity: 'error',
    //                       summary: 'Error',
    //                       detail: constantesApp._mensajes.msgErrorGenerico
    //                   })
    //               },
    //               complete:() => {
    //                }
    //           });
    //   }
  }

//   validar() {
//     let bError = false;
//     this.errorKanban = false;
//     this.errorOrden = false;
//     if( this.registerForm.get('title')?.value == null || this.registerForm.get('title')?.value == undefined
//           ||  this.registerForm.get('title')?.value == "")
//     {
//       this.errorKanban = true;
//       bError = true;
//     }
//     if( this.registerForm.get('nroorden')?.value == null || this.registerForm.get('nroorden')?.value == ""
//     || this.registerForm.get('nroorden')?.value == undefined )
//     {
//       this.errorOrden = true;
//       bError = true;
//     }
//     return bError;

//   }
}
