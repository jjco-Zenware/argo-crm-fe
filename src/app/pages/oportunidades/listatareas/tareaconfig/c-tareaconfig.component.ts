import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { constantesLocalStorage, mensajesQuestion } from '@constantes';
import { Subscription } from 'rxjs';
import { ConfirmationService, MessageService } from 'primeng/api';
import { SharedAppService } from '@sharedAppService';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { DialogService } from 'primeng/dynamicdialog';
import { ListatareasService } from '../service/listatareas.service';
import { CModalComentarioComponent } from '../modalComentario/c-modalcoment.component';
import { CListadoFileComponent } from '../../listaoportunidades/c-listado-file/c-listado-file.component';
import { Users } from '@interfaces';

@Component({
    selector: 'app-c-tareaconfig',
    templateUrl: './c-tareaconfig.component.html',
    styleUrls: ['./c-tareaconfig.component.scss'],
})
export class CTareaConfigComponent implements OnInit, OnDestroy {
    @Input() IA_data: any;

    $listSubcription: Subscription[] = [];

    frmDatosCab!: FormGroup;
    dataAdjunto: any;
    registerFormRegistro!: FormGroup;
    blockedDocument: boolean = false;
    mensajeSpinner: string = '';
    verAdjunto: boolean = false;
    ExcelData: any;
    onlyRead: boolean = false;
    errorMensaje: string = '';
    idTarea: any;
    lstSubTareas: any[] = [];
    comentarios: any[] = [];
    comentario: any;
    newComment: any = {
    idcomentario: 0,
    name: constantesLocalStorage.nombreUsuario,
    comentario: '',
    image: constantesLocalStorage.imagen,
    fechareg: '',
    idtarea: 0,
    indvig: true,
    idusuario: constantesLocalStorage.idusuario
    };
    totalcomentarios: number = 0;
    totaladjuntos: any;    
    verporPerfil: boolean = false;

    constructor(
        private fb: FormBuilder,
        private formBuilder: FormBuilder,
        private messageService: MessageService,
        private serviceSharedApp: SharedAppService,
        private serviceUtilitario: UtilitariosService,
        public dialogService: DialogService,
        private listatareasService: ListatareasService,
        private confirmationService: ConfirmationService
    ) {
        
    }

    ngOnInit(): void {
        console.log('ngOnInit CTareaConfigComponent', this.IA_data);
        this.idTarea = this.IA_data.data.idtarea;
        this.createFormRegistro();

        if (constantesLocalStorage.idperfil === 4) {
          this.verporPerfil = true;
        }else{this.verporPerfil = false;}

        if (this.idTarea > 0) {
            if (this.IA_data.paramReg === 'V') {
                this.dataAdjunto = {
                    idCliente: this.idTarea,
                    codtipoproc: 3, //adjuntos de tareas de oportunidad
                    veracciones: 1,
                    idoportunidad: this.IA_data.data.idoportunidad
                };
            } else {
                this.dataAdjunto = {
                    idCliente: this.idTarea,
                    codtipoproc: 3,
                    veracciones: 0,
                    idoportunidad: this.IA_data.data.idoportunidad
                };
            }
            this.verAdjunto = true;
            this.traerUno();
        } else {
            this.dataAdjunto = {
                idCliente: 0,
                codtipoproc: 3,
                veracciones: 0,
                idoportunidad: this.IA_data.data.idoportunidad
            };
        }
    }

    createFormRegistro() {
        //Agregar validaciones de formulario
        this.registerFormRegistro = this.formBuilder.group({
            idtarea: [{ value: this.idTarea, disabled: false }],
            idoportunidad: [{ value: 0, disabled: false }],
            cliente: [{ value: null, disabled: false }],
            fechaini: [{ value: null, disabled: false }],
            fechafin: [{ value: null, disabled: false }],
            completo: [{ value: null, disabled: false }],
            indvig: [{ value: false, disabled: false }],
            nroorden: [{ value: 0, disabled: false }],
            idtarea_origen: [{ value: 0, disabled: false }],
            descripcion: [{ value: false, disabled: false }],
            s_oportunidad: [{ value: false, disabled: false }],
            progreso: [{ value: 0, disabled: false }],
            tot_comentarios:[{ value: 0, disabled: false }],
            tot_adjuntos:[{ value: 0, disabled: false }],
        });
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
            this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    setSpinner(valor: boolean) {
        this.blockedDocument = valor;
    }

    traerUno() {
        this.registerFormRegistro.patchValue(this.IA_data.data);
        this.totalcomentarios = this.registerFormRegistro.value.tot_comentarios;
        this.totaladjuntos = this.registerFormRegistro.value.tot_adjuntos;
        this.obtenerSubTareas();
        this.listarComentarios();      
    }


    agregarSubTarea() {
        let fechaini;
        let fechafin;
        fechaini = this.registerFormRegistro.value.fechaini;
        fechafin = this.registerFormRegistro.value.fechafin;

        if (fechaini.toString().length === 10) {
            fechaini = new Date(this.serviceUtilitario.formatFecha(fechaini));
        }
        if (fechafin.toString().length === 10) {
            fechafin = new Date(this.serviceUtilitario.formatFecha(fechafin));
        }

        const objeto = {
            idtarea: 0,
            idtarea_origen: this.idTarea,
            descripcion: '',
            fechaini: fechaini,
            fechafin: fechafin,
            progreso: 0,
            completo: false,
            indvig: true,
            horaini:'00:00',
            horafin:'00:00'
        };
        console.log('agregarSubTarea', objeto);

        const $agregarSubTarea = this.listatareasService
            .tareaPrc(objeto)
            .subscribe({
                next: (rpta: any) => {
                    this.obtenerSubTareas();
                },
                error: (err) => {
                    this.serviceSharedApp.messageToast();
                },
                complete: () => {},
            });
        this.$listSubcription.push($agregarSubTarea);
    }

    onComment(event: any) {
        console.log('onComment...', event);
        const desdeStr = this.serviceUtilitario.obtenerFechaActualFormat();
        event.preventDefault();
        if (this.comentario.trim().length > 0) {
            this.newComment = {
                ...this.newComment,
                comentario: this.comentario,
                fechareg: desdeStr,
                idtarea: this.idTarea,
            };

            const $comentarioTareaPrc = this.listatareasService
                .comentarioTareaPrc(this.newComment)
                .subscribe({
                    next: (rpta: any) => {
                        console.log('comentarioTareaPrc...', rpta);
                        this.comentario = '';
                        this.listarComentarios();
                    },
                    error: (err) => {
                        this.setSpinner(false);
                        this.serviceSharedApp.messageToast();
                    },
                    complete: () => {},
                });
            this.$listSubcription.push($comentarioTareaPrc);
        }
    }

    listarComentarios() {
      this.setSpinner(true);
                      this.mensajeSpinner="Cargando...!";
        const $agregarSubTarea = this.listatareasService
            .listarComentariosTareas(this.idTarea)
            .subscribe({
                next: (rpta: any) => {
                  this.setSpinner(false);
                    console.log('listarComentarios...', rpta);
                    this.comentarios = rpta;
                },
                error: (err) => {
                    this.setSpinner(false);
                    this.serviceSharedApp.messageToast();
                },
                complete: () => {},
            });
        this.$listSubcription.push($agregarSubTarea);
    }

    obtenerSubTareas() {
        this.mensajeSpinner = 'Cargando...';
        this.setSpinner(true);
        const $agregarSubTarea = this.listatareasService
            .listarSubTareas(this.idTarea)
            .subscribe({
                next: (rpta: any) => {
                    this.setSpinner(false);
                    console.log('obtenerSubTareas...', rpta);
                    this.lstSubTareas = rpta;

                    // let lstActividades: any[] = [];
                    // let lista = rpta;
                    // lista.forEach((element: any) => {
                    //     if (element.actividades !== null) {
                    //         lstActividades = element.actividades;
                    //         console.log('lstActividades[i]...', lstActividades);
                    //     }
                    // });

                    //console.log('this.lstSubTareas...', this.lstSubTareas);
                    
                },
                error: (err) => {
                    this.setSpinner(false);
                    this.serviceSharedApp.messageToast();
                },
                complete: () => {
                    this.calculateProgress();
                },
            });
        this.$listSubcription.push($agregarSubTarea);
    }

    editarRegistro(data: any, value: number) {

        let vigente;
        if (value === 0) {
            vigente = false;
        } else {
            vigente = true;
        }

        this.mensajeSpinner = 'Actualizando...';
        console.log('editarRegistro...', data);
        this.setSpinner(true);

        let fechaini;
        let fechafin;
        fechaini = data.fechaini;
        fechafin = data.fechafin;
        let horaini = data.horaini;
        let horafin = data.horafin;
        console.log('horaini...', horaini);
        console.log('horafin...', horafin);

        if (fechaini.toString().length === 10) {
            fechaini = new Date(this.serviceUtilitario.formatFecha(fechaini));
        }
        if (fechafin.toString().length === 10) {
            fechafin = new Date(this.serviceUtilitario.formatFecha(fechafin));
        }

        if (horaini.toString().length > 5) {
            horaini = data.horaini.getHours() + ':' + data.horaini.getMinutes();
        }

        if (horafin.toString().length > 5) {
            horafin = data.horafin.getHours() + ':' + data.horafin.getMinutes();
        }

        const objeto = {
            idtarea: data.idtarea,
            idtarea_origen: this.idTarea,
            descripcion: data.descripcion,
            fechaini: fechaini,
            fechafin: fechafin,
            progreso: 0,
            completo: data.completo,
            indvig: vigente,
            horaini: horaini,
            horafin: horafin,
        };

        console.log('objeto editar...', objeto);

        this.listatareasService.tareaPrc(objeto).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.log('rpta...', rpta);
                this.obtenerSubTareas();
            },
            error: (err) => {
                this.setSpinner(false);
                this.serviceSharedApp.messageToast();
            },
            complete: () => {},
        });
    }

    eliminarRegistro(data: any) {
        //preguntar si desea eliminar subtarea
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            message:
                '¿Desea Eliminar SubTarea ' +
                '<b>' +
                data.descripcion +
                '</b>' +
                '?',
            accept: () => {
                this.editarRegistro(data, 0);
            },
        });
    }

    calculateProgress() {
        console.log('Cálculo...');
        let tot;
        let completed = this.lstSubTareas.filter(
            (t: { completo: any }) => t.completo
        ).length;

        if (this.lstSubTareas.length == 0) {
            tot = 0;
        } else {
            tot = Math.round(100 * (completed / this.lstSubTareas.length));
        }
        if (tot === 100) {
            this.registerFormRegistro.get('completo')?.setValue(true);
        } else {
            this.registerFormRegistro.get('completo')?.setValue(false);
        }
        console.log('tot...', tot);
        this.registerFormRegistro.get('progreso')?.setValue(tot);
        this.editarProgreso();
    }

    editarProgreso() {
        // this.mensajeSpinner = "Actualizando...";
        // this.setSpinner(true);

        let fechaini;
        let fechafin;
        fechaini = this.registerFormRegistro.value.fechaini;
        fechafin = this.registerFormRegistro.value.fechafin;

        if (fechaini.toString().length === 10) {
            fechaini = new Date(this.serviceUtilitario.formatFecha(fechaini));
        }
        if (fechafin.toString().length === 10) {
            fechafin = new Date(this.serviceUtilitario.formatFecha(fechafin));
        }

        const objeto = {
            ...this.registerFormRegistro.value,
            fechaini: fechaini,
            fechafin: fechafin,
        };

        console.log('objeto...', objeto);

        this.listatareasService.tareaPrc(objeto).subscribe({
            next: (rpta: any) => {
                //this.setSpinner(false);
                console.log('rpta...', rpta);
            },
            error: (err) => {
                this.setSpinner(false);
                this.serviceSharedApp.messageToast();
            },
            complete: () => {},
        });
    }

    delComentario(dato:any){
      console.log('delComentario...', dato);
      dato.idusuario = constantesLocalStorage.idusuario;
       this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            message: '¿Desea Eliminar Comentario ' +
                '<b>' +
                dato.comentario +
                '</b>' +
                '?',
            accept: () => {
                      
                 this.listatareasService.comentarioTareaDel(dato).subscribe({
                  next: (rpta: any) => {
                      this.setSpinner(false);
                      console.log('rpta...', rpta);
                      this.listarComentarios();
                  },
                  error: (err) => {
                      this.setSpinner(false);
                      this.serviceSharedApp.messageToast();
                  },
                  complete: () => {},
              });
            },
        });       
    }

     agregarComentario(data: any ) {
        const refMensaje = this.dialogService.open(CModalComentarioComponent, {
            data: data,
            header: 'SUB TAREA: '  + data.descripcion.toUpperCase(),
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
            width: '35%',
        });
        refMensaje.onClose.subscribe((rpta: any) => {
           this.obtenerSubTareas();
        });
    }

    anexos(dato: any, param: string) {
            console.log("anexos : ", dato);
            const ref = this.dialogService.open(CListadoFileComponent, {
                data: { idoportunidad: this.IA_data.data.idoportunidad , codtipoproc: 3, idnroproceso: dato.idtarea, parametro: param, texto: dato.descripcion},
                header: dato.title,
                styleClass: 'testDialog',
                closeOnEscape: false,
                closable: true,
            });
            ref.onClose.subscribe(() => {
                this.obtenerSubTareas();
              });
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
