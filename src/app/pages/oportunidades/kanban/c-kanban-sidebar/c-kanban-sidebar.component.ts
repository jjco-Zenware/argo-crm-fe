import { Component, OnDestroy, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { KanbanCard, Comments, ListName, Tasks, Contacto, Cliente, Moneda, Assignees, Users, TareaAsignado, TaskList } from '@interfaces';
import { CKanbanAppComponent } from '../c-kanban.component';
import { Subscription } from 'rxjs';
import {  ConfirmationService, MenuItem, Message, MessageService } from 'primeng/api';
import { KanbanService } from '../service/kanban.service';
import { MemberService } from '../service/member.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesLocalStorage, mensajesQuestion } from '@constantes';
import { UtilitariosService } from 'src/app/services/utilitarios.service';

@Component({
    selector: 'c-kanban-sidebar',
    templateUrl: './c-kanban-sidebar.component.html',
    styleUrls: ['./c-kanban-sidebar.component.scss'],
})
export class CKanbanSidebarComponent implements OnDestroy {

    @Output() actualizarKanban = new EventEmitter<string>();
    card: KanbanCard = {id:'0', monto: 0, tipocambio:0, taskList: {title: 'Lista de tareas sin título', tasks: []}};
    formValue!: KanbanCard;
    listId: string = '';
    headerTitle: string = '';
    filteredAssignees: Assignees[] = [];
    filteredContac: Contacto[] = [];
    assignees: Assignees[] = [];
    assigneesTarea: TareaAsignado[] = [];
    asignadosTareas: TareaAsignado[] = [];
    contacs: Contacto[] = [];
    lstTotalcontacs: Contacto[] = [];
    contacto: Contacto = {idcontacto: 0, idcliente:0, nombrecontacto: '', cargo: '',image:'', telefono:'' };
    clientes: any[] = [];
    filteredClientes: any[] = [];
    newComment: Comments = { idcomentario:0, name: constantesLocalStorage.nombreUsuario, text: '', image:'ivanmagalhaes.png', fechareg:'' };
    newTask: Tasks = { idtarea:0,sidtarea:'', text: '', completed: false, fechafin: '',fechaini: '',  asignados: []};
    comment: string = '';
    taskContent: string = '';
    timeout: any = null;
    showTaskContainer: boolean = false;
    menuItems: MenuItem[] = [];
    listNames: ListName[] = [];
    cardSubscription: Subscription;
    listSubscription: Subscription;
    listNameSubscription: Subscription;
    contactoVisible: boolean = false;
    disabledCli: boolean = false;
    Clientes: Cliente []=[];
    Monedas: Moneda []=[];
    selectedCliente: Cliente | undefined;
    listaContacInicial: any = undefined;
    contactoNew!: Contacto;
    Usuarios: Users []=[];
    cliente!: Cliente;
    clienteVisible: boolean = false;
    personaNatural: boolean = false;
    asignadosTareaVisible: boolean = false;
    filteredAsignadosTareas: TareaAsignado[] = [];
    idtarea: number = 0;

    @ViewChild('inputTitle') inputTitle!: ElementRef;
    @ViewChild('inputTaskListTitle') inputTaskListTitle!: ElementRef;
    @ViewChild('inputTaskList') inputTaskList!: ElementRef;

    @Output() TaskList = new EventEmitter<any>();
    @Output() contactos = new EventEmitter<any>();

    blockedDocument: boolean = false;

    registerFormContacto: any= FormGroup;
    registerFormCliente: any= FormGroup;
    submitted = false;
    IdContacto: number = 0;
    errorMensaje: string = "";
    IdCliente: any;
    isLoading: boolean = false;
    minDateValue!: Date;
    maxDateValue!: Date;
    etiquetaMonto: string = "";
    minDateValueTarea!: Date;
    maxDateValueTarea!: Date;

    dropdownItemsTipPer = [
        { name: 'Jurídica', code: 'J' },
        { name: 'Natural', code: 'N' }
    ];

    dropdownItemsNac = [
        { name: 'Extranjero', code: '0' },
        { name: 'Nacional', code: '1' }
    ];

    dropdownItemsTipNro = [
        { name: 'RUC', code: 'RUC' },
        { name: 'DNI', code: 'DNI' }
    ];

    constructor(
        public parent: CKanbanAppComponent,
        private memberService: MemberService,
        private kanbanService: KanbanService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private formBuilder: FormBuilder,
        private utilitariosService: UtilitariosService
    ) {
        this.cardSubscription = this.kanbanService.selectedCard$.subscribe(
            (data) => {
                this.card = data;
                console.log('this.data...', data );

                if(data.id == '0'){
                    this.disabledCli = false;
                    data.startDate = this.utilitariosService.obtenerFechaActualFormat();
                    this.minDateValue = this.utilitariosService.obtenerFechaActual();

                }else{
                    this.disabledCli = true;
                    this.contacs = data.contactos!;
                    this.getContactos(data.idcliente);
                    this.IdCliente = data.idcliente;
                }

                this.formValue = { ...data };
                if(data.id == '0'){
                    //this.addTaskDefault();
                    this.etiquetaMonto="Monto Dolares";
                    this.formValue.montodolar = 0;
                    this.formValue.nomcreador = constantesLocalStorage.nombreUsuario;
                }else{
                    this.cambioDolaresK(data.idmoneda);
                }
                console.log('this.formValue...', this.formValue );
            }
        );
        this.listSubscription = this.kanbanService.selectedListId$.subscribe(
            (data) => (this.listId =  data));
        this.listNameSubscription = this.kanbanService.listNames$.subscribe(
            (data) => (this.listNames = data)
        );
    }

    get formContacto() { return this.registerFormContacto.controls; }
    get formCliente() { return this.registerFormCliente.controls; }

    ngOnInit(): void {
        this.asignadosTareas = [];
        this.listaAsignados();
        this.listaClientes();
        this.listaUsuarios();
        this.listaMonedas();

        this.createFormContacto();
        this.createFormCliente();
    }

    createFormContacto() {
        //Agregar validaciones de formulario
        this.registerFormContacto = this.formBuilder.group({
        nombrecontacto: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        telefono: ['', [Validators.required]],
        cargo: ['', [Validators.required]],
        });
    }

    createFormCliente() {
        //Agregar validaciones de formulario
        this.registerFormCliente = this.formBuilder.group({
        idrolpersona: [{ value: 'CLI', disabled: false }],
        tipopersona :  [{ value: 'J', disabled: false }],
        tipoalta : [{ value: 'NOR', disabled: false }],
        indnacionalidad: [{ value: null, disabled: false }, [Validators.required]],
        idpais: [{ value: '1', disabled: false }],
        idtipodoc: [{ value: null, disabled: false }, [Validators.required]],
        nrodocumento: [{ value: null, disabled: false }, [Validators.required]],
        appaterno: [{ value: null, disabled: false }, [Validators.required]],
        apmaterno: [{ value: null, disabled: false }, [Validators.required]],
        apcasada: [{ value: null, disabled: false }],
        nombres: [{ value: null, disabled: false }, [Validators.required]],
        razonsocial: [{ value: null, disabled: false }, [Validators.required]],
        nomcomercial: [{ value: null, disabled: false }],
        direcresumen: [{ value: null, disabled: false }, [Validators.required]],
        telefresumen: [{ value: null, disabled: false }],
        email: ['', [Validators.required, Validators.email]],
        paginaweb: [{ value: null, disabled: false }],
        facebook: [{ value: null, disabled: false }],
        youtube: [{ value: null, disabled: false }],
        indmigrado :  [{ value: false, disabled: false }],
        indestado:  [{ value: '1', disabled: false }],
        indvig :  [{ value: true, disabled: false }],
        fechareg: [{ value: new Date(), disabled: false }],
        iduserreg : [{ value: 1, disabled: false }],
        fechaact: [{ value: new Date(), disabled: false }],
        iduseract: [{ value: 1, disabled: false }],
        idpersona: [{ value: 0, disabled: false }],
        tipocambio: [{ value: 0, disabled: false }],
        });
    }

    guardarContacto() {
        this.submitted = true;
        // deténgase aquí si el formulario no es válido
        if (this.registerFormContacto.invalid) {
            return;
        }
        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            console.log('Id Contacto',this.IdContacto);
            if (this.IdContacto !== 0) {
                for (let i = 0; i < this.listaContacInicial.length; i++) {
                    //console.log('en el for', this.listaContacInicial[i].idcontacto);
                    if (this.IdContacto === this.listaContacInicial[i].idcontacto) {
                        console.log('en el if del for',this.listaContacInicial[i]);
                        this.formValue?.contactos?.splice(i, 1);
                    }
                }
            }
            //console.log('lista despues de eliminar', this.listaContacInicial);
            this.formValue?.contactos?.unshift(this.contacto ={
                idcontacto: this.IdContacto,
                idcliente: this.IdCliente,
                nombrecontacto : this.registerFormContacto.value.nombrecontacto,
                email : this.registerFormContacto.value.email,
                telefono: this.registerFormContacto.value.telefono,
                cargo:this.registerFormContacto.value.cargo,
                image: "ivanmagalhaes.png",
            });
            this.contactos.emit(this.formValue.contactos);
            this.contactoVisible=false;
        }
    }

    ngOnDestroy() {
        this.cardSubscription.unsubscribe();
        this.listSubscription.unsubscribe();
        this.listNameSubscription.unsubscribe();
        clearTimeout(this.timeout);
    }

    close() {
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            //target: event.target || new EventTarget,
            message: '¿Estás seguro Salir de la Oportunidad?',
            //icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.parent.sidebarVisible = false;
                this.resetForm();
            }
        });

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

    filterContac(event: any) {
        let filtered: Contacto[] = [];
        let query = event.query;

        for (let i = 0; i < this.lstTotalcontacs.length; i++) {
            let contac = this.lstTotalcontacs[i];
            if (
                contac.nombrecontacto &&
                contac.nombrecontacto.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(contac);
            }
        }
        this.filteredContac = filtered;
    }

    filterAsignadoTarea(event: any) {
        let filtered: TareaAsignado[] = [];
        let query = event.query;

        for (let i = 0; i < this.assigneesTarea.length; i++) {
            let asignadotar = this.assigneesTarea[i];
            if (
                asignadotar.name &&
                asignadotar.name.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(asignadotar);
            }
        }

        this.filteredAsignadosTareas = filtered;
    }

    onComment(event: Event) {
        const desdeStr = this.utilitariosService.obtenerFechaActualFormat();
        event.preventDefault();
        if (this.comment.trim().length > 0) {
            this.newComment = { ...this.newComment, text: this.comment, fechareg: desdeStr};
            this.formValue?.comments?.unshift(this.newComment);
            this.comment = '';
        }
    }

    onSave() {
        this.isLoading = true;

        //event.preventDefault();
        if (this.validarDatos())
        {
            this.isLoading = false;
            console.log("errorMensaje : ", this.errorMensaje);
            this.messageService.add({severity: 'info', summary: 'Validación', detail: this.errorMensaje });
            return;
        }

        let objectPriority ={
            color : "",
            title : "",
        }

        for (let i = 0; i < this.formValue.taskList.tasks.length; i++) {
            this.formValue.taskList.tasks[i].nroorden = i + 1;
        }
        console.log('this.formValue.taskList', this.formValue.taskList);

        this.card = { ...this.formValue };
        this.card.priority = objectPriority;
        this.card.idlista = parseInt(this.listId);

        const $updateCard = this.kanbanService.prcCard(this.card, this.listId)
            .subscribe({
                next: (rpta:any) => {
                   if (rpta.procesoSwitch == 0){
                    this.isLoading = false;
                    this.actualizarKanban.emit();
                   }
                },
                error:(err)=>{
                    this.isLoading = false;
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico
                    })
                },
                complete:() => {
                    //this.close();
                    this.parent.sidebarVisible = false;
                this.resetForm();
                 }
            });
    }

    onMove(listId: string) {
        this.kanbanService.moveCard(this.formValue, listId, this.listId);
    }

    onDelete() {
        console.log("this.card...",this.card);
        const $updateCard = this.kanbanService.deleteCard(this.card.id , this.listId)
            .subscribe({
                next: (rpta:any) => {
                   console.log("rpta deleteCard : ", rpta);
                   if (rpta.resultProceso == "0"){
                    this.actualizarKanban.emit(rpta.resultProceso);
                   }
                },
                error:(err)=>{
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico
                    })
                },
                complete:() => {
                    console.log("rpta deleteCard complete ");
                    //this.close();
                    this.parent.sidebarVisible = false;
                this.resetForm();
                 }
            });
    }

    eliminarCard(event: Event) {
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            target: event.target || new EventTarget,
            message: '¿Estás seguro de Eliminar la Oportunidad '+ '<b>'+this.card.title +'</b>'+ '?',
            //icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.onDelete();
                this.resetForm();
            }
        });
    }

    resetForm() {
        this.formValue = {
            id: '0',
            monto:0,
            tipocambio:0,
            taskList: { title: 'Lista de tareas sin título', tasks: [] },
        };
    }

    addTask(event: Event) {
        event.preventDefault();
        const desdeStr = this.utilitariosService.obtenerFechaActualFormat();

        this.minDateValueTarea = this.utilitariosService.obtenerFechaActual();;

        console.log('this.minDateValueTarea...', this.minDateValueTarea);
        console.log('desdeStr...', desdeStr);

        if (this.taskContent.trim().length > 10) {
            this.newTask = { idtarea:0, sidtarea:'', text: this.taskContent, completed: false, fechafin: '',fechaini: desdeStr,  asignados: [ { idasignado: constantesLocalStorage.idusuario, name: constantesLocalStorage.nombreUsuario, image:"asiyajavayant.png", idtarea:0 }] };
            this.formValue.taskList?.tasks.unshift(this.newTask);
            this.taskContent = '';
            this.calculateProgress();
        }else{
            this.messageService.add({severity: 'info', detail: "Debe Ingresar más de 10 Carácteres." });
        }
    }

    // addTaskDefault() {
    //     let lstTask = [
    //         { idtarea:0, sidtarea:'', text: 'Revisión de especificaciones técnicas', completed: false, fechafin: '', fechaini: '', asignados: []},
    //         { idtarea:0, sidtarea:'', text: 'Diseño de Solución - Arquitectura según EETT', completed: false, fechafin: '',fechaini: '',  asignados: []},
    //         { idtarea:0, sidtarea:'', text: 'Solicitar cotizaciones a proveedor', completed: false, fechafin: '',fechaini: '',  asignados: []},
    //         { idtarea:0, sidtarea:'', text: 'Elaborar BC', completed: false, fechafin: '',fechaini: '',  asignados: [], nrorden:4},
    //         { idtarea:0, sidtarea:'', text: 'Elaboracion de propuesta preliminar', completed: false, fechafin: '',fechaini: '',  asignados: []},
    //     ];
    //     this.formValue.taskList.tasks = lstTask;
    // }

    removeTask(index:number) {
        this.formValue.taskList.tasks.splice(index, 1);
        this.TaskList.emit(this.formValue.taskList);
        this.calculateProgress();
    }

    focus(arg: number) {
        if (arg == 1) {
            this.timeout = setTimeout(
                () => this.inputTitle.nativeElement.focus(),
                1
            );
        }
        if (arg == 2) {
            this.timeout = setTimeout(
                () => this.inputTaskListTitle.nativeElement.focus(),
                1
            );
        }
        if (arg == 3) {
            this.timeout = setTimeout(
                () => this.inputTaskList.nativeElement.focus(),
                1
            );
        }
    }

    changeHeaderTitle(arg: number, contac: any) {
        console.log('changeHeaderTitle...',this.formValue.idcliente );

        if (this.formValue.idcliente === 0) {
            this.messageService.add({severity: 'info', detail: "Debe elegir un cliente" });
            return;
        }

        this.submitted = false;
        this.registerFormContacto.reset();

        this.listaContacInicial = this.formValue.contactos;
        console.log('lista contactos', this.listaContacInicial);

        if (arg == 1) {
            this.headerTitle = "Nuevo Contacto";
            this.IdContacto = 0;
        }
        if (arg == 2) {
            this.headerTitle = "Editar Contacto";
            console.log(contac.idcontacto);
            console.log(contac.nombrecontacto);
            console.log(contac.email);
            console.log(contac.telefono);
            console.log(contac.cargo);

            //this.registerForm.nombre = contac.nombrecontacto;

            //this.registerForm.get('idcontacto').setValue(contac.idcontacto);
            this.IdContacto = contac.idcontacto;
            this.registerFormContacto.get('nombrecontacto').setValue(contac.nombrecontacto);
            this.registerFormContacto.get('email').setValue(contac.email);
            this.registerFormContacto.get('telefono').setValue(contac.telefono);
            this.registerFormContacto.get('cargo').setValue(contac.cargo);

        }
        this.contactoVisible=true;
    }

    filterCliente(event: any) {
        const filtered: any[] = [];
        const query = event.query;
        for (let i = 0; i < this.clientes.length; i++) {
            const cliente = this.clientes[i];
            if (cliente.name.toLowerCase().indexOf(query.toLowerCase()) == 0) {
                filtered.push(cliente);
            }
        }

        this.filteredClientes = filtered;
    }

    // calculateProgressAss(tarea: any) {
    //     console.log('calculateProgressAss...', tarea);

    //     if (tarea.asignados.length > 0 ) {

    //     }else{
    //         for (let i = 0; i < this.formValue.taskList.tasks.length; i++) {
    //             if (this.formValue.taskList.tasks[i].idtarea = tarea.idtarea)  {
    //                 this.formValue.taskList.tasks[i].completed = false;
    //             }
    //         }

    //         // let listaTareas = this.formValue.taskList.tasks;
    //         // this.formValue.taskList.tasks = [];
    //         //  this.formValue.taskList.tasks = listaTareas;
    //         //this.TaskList.emit(this.formValue.taskList?.tasks);
    //         //console.log('listaTareas...', listaTareas);
    //         this.messageService.add({severity: 'info', detail: "La Tarea no tiene un Usuario Asignado." });
    //         return;
    //     }

    //     if (this.formValue.taskList) {
    //         let completed = this.formValue.taskList.tasks.filter(
    //             (t: { completed: any; }) => t.completed
    //         ).length;

    //         if (this.formValue.taskList.tasks.length == 0) {
    //             this.formValue.progress = 0;
    //         } else {
    //             this.formValue.progress = Math.round(
    //                 100 * (completed / this.formValue.taskList.tasks.length)
    //             );
    //         }
    //     }
    // }

    calculateProgress() {
        console.log('Cálculo...');
        if (this.formValue.taskList) {
            let completed = this.formValue.taskList.tasks.filter(
                (t: { completed: any; }) => t.completed
            ).length;

            if (this.formValue.taskList.tasks.length == 0) {
                this.formValue.progress = 0;
            } else {
                this.formValue.progress = Math.round(
                    100 * (completed / this.formValue.taskList.tasks.length)
                );
                //console.log('Cálculo...' , completed / this.formValue.taskList.tasks.length);
            }

           //console.log('completas...' ,completed);
           //console.log('tareas...' ,this.formValue.taskList.tasks.length);
           //console.log('Cálculo...' , completed / this.formValue.taskList.tasks.length);
        }
    }

    validarDatos():boolean{
        let _error = false;
        this.errorMensaje="";

           if (this.formValue.title === "" || this.formValue.title === " ")
           {
                this.errorMensaje="Ingresar Titulo...!";
                _error = true;
           }

           if (!_error && this.formValue.idcliente === 0)
           {
                this.errorMensaje="Ingresar Cliente...!";
                _error = true;
           }

           if (!_error && (this.formValue.monto === 0 || this.formValue.monto === null))
            {
                this.errorMensaje="Ingresar Monto...";
                _error = true;
            }

            if (!_error && (this.formValue.tipocambio === 0 || this.formValue.tipocambio === null))
            {
                this.errorMensaje="Ingresar Tipo de Cambio...";
                _error = true;
            }

           if (!_error && (this.formValue.description === "" || this.formValue.description === " "))
           {
                this.errorMensaje="Ingresar Descripción...!";
                _error = true;
           }

           if ( !_error && (this.formValue.startDate === "" || this.formValue.startDate === " "))
           {
                this.errorMensaje="Ingresar Fecha de Inicio...!";
                _error = true;
           }

           if ( !_error && (this.formValue.dueDate === "" || this.formValue.dueDate === " "))
           {
                this.errorMensaje="Ingresar Fecha de Vencimiento...!";
                _error = true;
           }
           if ( !_error && (this.formValue.taskList?.tasks.length === 0 ))
           {
                this.errorMensaje="Ingresar como Mínimo una Tarea...!";
                _error = true;
           }

           if (!_error) {
            for (let i = 0; i < this.formValue.taskList.tasks.length; i++) {
                if (this.formValue.taskList.tasks[i].fechaini === "" ||this.formValue.taskList.tasks[i].fechaini === " " ) {
                   this.errorMensaje="Ingresar Fecha Inicial de la Tarea...!";
                   _error = true;
                }
                if (this.formValue.taskList.tasks[i].fechafin === "" ||this.formValue.taskList.tasks[i].fechafin === " " ) {
                   this.errorMensaje="Ingresar Fecha Final de la Tarea...!";
                   _error = true;
                }
              }
           }

           //this.formValue.taskList?.tasks
           return _error;
         }

    listaClientes() {
        let tiporol ="CLI";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Clientes = rpta;

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    listaMonedas() {
        this.kanbanService.obtenerMonedas().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Monedas = rpta;

            // if (!rpta.estado) {
            //     this.messageService.clear();
            //     this.messageService.add({
            //     severity: 'info',
            //     summary: 'Info Monedas',
            //     detail: mensajesQuestion.msgErrorGenerico,
            //     });
            //     return;
            // }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    listaUsuarios() {
        this.kanbanService.listarUsuarios().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Usuarios = rpta;

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    getContactos(idcliente: any) {
        this.IdCliente= idcliente;
        this.kanbanService.obtenerContactos(idcliente).subscribe({
            next: (rpta: any) => {
            this.lstTotalcontacs = rpta;
            },

            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
                });
            },
            complete: () => {
            },
        });
    }

    listaAsignados() {
        this.kanbanService.obtenerUsuarios().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.assignees = rpta;
            this.assigneesTarea = rpta;

            // if (!rpta.estado) {
            //     this.messageService.clear();
            //     this.messageService.add({
            //     severity: 'info',
            //     summary: 'Info Usuarios',
            //     detail: mensajesQuestion.msgErrorGenerico,
            //     });
            //     return;
            // }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: mensajesQuestion.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    /*INICIO PRC CLIENTE*/
    NuevoCliente()  {
        // this.cliente = {
        //     apcasada:'',
        //     appaterno:'',
        //     apmaterno:'',
        //     direcresumen:'',
        //     email:'',
        //     facebook:'',
        //     fechaact: new Date(),
        //     fechareg: new Date(),
        //     idcliente: 0,
        //     idpais:'1',
        //     idrolpersona:"CLI",
        //     idtipodoc  :"",
        //     iduseract : 1,
        //     iduserreg :  1,
        //     indestado:  "1",
        //     indmigrado :  false,
        //     indnacionalidad :  '',
        //     indvig :  true,
        //     nombres :  "",
        //     nomcomercial :  "",
        //     nrodocumento : "",
        //     paginaweb :  "",
        //     razonsocial: "",
        //     telefresumen :  "",
        //     tipoalta : "NOR",
        //     tipopersona :  "J",
        //     youtube:   '',
        //     idpersona: 0,
        // };
        //console.log('cambioTipoPer',this.registerFormCliente.get('tipopersona').value);
        //this.formCliente.tipopersona === 'J';
        //this.registerFormCliente.get('tipopersona').setValue('J');
        this.cambioTipoPer('J');
        this.submitted = false;
        this.headerTitle= 'Nuevo Cliente' ;
        this.clienteVisible = true;
    }

    cambioTipoPer(dato: any) {
      if (dato === 'J') {
        this.personaNatural = false;

        this.registerFormCliente.get('razonsocial')?.clearValidators();
        this.registerFormCliente.get('razonsocial')?.setValidators(Validators.required);
        this.registerFormCliente.get('razonsocial')?.updateValueAndValidity();

        this.registerFormCliente.get('nombres')?.clearValidators();
        this.registerFormCliente.get('nombres')?.updateValueAndValidity();

        this.registerFormCliente.get('appaterno')?.clearValidators();
        this.registerFormCliente.get('appaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('apmaterno')?.clearValidators();
        this.registerFormCliente.get('apmaterno')?.updateValueAndValidity();
      }else{
        this.personaNatural = true;

        this.registerFormCliente.get('nombres')?.clearValidators();
        this.registerFormCliente.get('nombres')?.setValidators(Validators.required);
        this.registerFormCliente.get('nombres')?.updateValueAndValidity();

        this.registerFormCliente.get('appaterno')?.clearValidators();
        this.registerFormCliente.get('appaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('appaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('apmaterno')?.clearValidators();
        this.registerFormCliente.get('apmaterno')?.setValidators(Validators.required);
        this.registerFormCliente.get('apmaterno')?.updateValueAndValidity();

        this.registerFormCliente.get('razonsocial')?.clearValidators();
        this.registerFormCliente.get('razonsocial')?.updateValueAndValidity();
    }
    }

    cambioTipoDoc(dato: any) {
        if (dato == 'RUC') {
            //this.idtipodoc
        }else{
            //this.cliente.tipopersona == 'N';
        }
    }

    guardarCliente() {
        this.submitted = true;
        console.log('guardarCliente...', this.registerFormCliente.getRawValue());

        // deténgase aquí si el formulario no es válido
        if (this.registerFormCliente.invalid) {
            console.log('deténgase aquí si el formulario no es válido');
            return;
        }

        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            this.kanbanService.prcClientes(this.registerFormCliente.getRawValue())
                .subscribe({
                next: (rpta:any) => {
                    console.log("rpta prcClientes : ", rpta);
                    if (rpta.procesoSwitch == 0){
                        this.messageService.add({severity: 'success', detail: "Operación exitosa" });
                        this.listaClientes();
                        this.clienteVisible = false;
                        }else{
                            this.messageService.add({severity: 'error', detail: rpta.mensaje });
                        }
                },
                error:(err)=>{
                    console.error('error : ',err)
                    this.messageService.clear();
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: mensajesQuestion.msgErrorGenerico
                    })
                },
                complete:() => {}
                });
        }
    }

    /*FIN PRC CLIENTE */

    AsignarTarea(task: Tasks)  {
        console.log('task...' ,task);
        this.asignadosTareas=[];
        this.idtarea = task.idtarea;
        this.asignadosTareas = task.asignados;
        this.headerTitle= 'Responsable de Tarea';
        this.asignadosTareaVisible = true;
    }

    aceptarAsignado()  {
        console.log(' this.asignadosTareas.length....', this.asignadosTareas.length);

        // for (let i = 0; i < this.asignadosTareas.length; i++) {
        //     this.asignadosTareas[i].idtarea = this.idtarea

        //     for (let x = 0; x < this.formValue.taskList?.tasks.length; x++) {

        //         if (this.formValue.taskList?.tasks[x].idtarea == this.idtarea) {

        //             for (let z = 0; z < this.formValue.taskList?.tasks[x].asignados.length; z++) {
        //                 //this.formValue.taskList?.tasks[x].asignados.pop();
        //                 if (this.formValue.taskList?.tasks[x].asignados[z].idasignado == (this.asignadosTareas[i].idasignado)){
        //                     //this.formValue.taskList?.tasks[x].asignados.pop();
        //                     delete this.formValue.taskList?.tasks[x].asignados[z];
        //                 }
        //             }
        //         }
        //     }
        //    }

        if (this.asignadosTareas.length > 0) {

           for (let i = 0; i < this.asignadosTareas.length; i++) {
            this.asignadosTareas[i].idtarea = this.idtarea

            for (let x = 0; x < this.formValue.taskList?.tasks.length; x++) {

                if (this.formValue.taskList?.tasks[x].idtarea == this.idtarea) {

                    for (let z = 0; z < this.formValue.taskList?.tasks[x].asignados.length; z++) {
                        if (this.formValue.taskList?.tasks[x].asignados[z].idasignado == (this.asignadosTareas[i].idasignado)){
                            this.formValue.taskList?.tasks[x].asignados.pop();
                        }
                    }
                    this.formValue.taskList?.tasks[x].asignados.unshift(this.asignadosTareas[i]);
                }
            }
           }
        }

        console.log('this.formValue.taskList?.tasks....',this.formValue.taskList?.tasks);
        this.asignadosTareaVisible = false;
    }

    setFechaMin(event: Date){
        this.minDateValue = event;
    }

    setFechaMax(event: Date){
        this.maxDateValue = event;
    }

    cambioDolaresK(id: any) {
        this.formValue.montodolar = 0;
        if (id === 1) {
         this.etiquetaMonto="Monto Dolares";
         if (this.formValue.monto > 0 && this.formValue.tipocambio > 0 ) {
             this.formValue.montodolar = this.formValue.monto / this.formValue.tipocambio;
            }
        }
        if (id === 2) {
         this.etiquetaMonto="Monto Soles";
         if (this.formValue.monto > 0 && this.formValue.tipocambio > 0 ) {
             this.formValue.montodolar = this.formValue.monto * this.formValue.tipocambio;
            }
        }
     }

    cambioDolares(id: any) {
       console.log('cambioDolares', id);
       this.formValue.montodolar = 0;
       this.formValue.tipocambio = 0;
       this.formValue.monto = 0;

       if (id === 1) {
        this.etiquetaMonto="Monto Dolares";
        // if (this.formValue.monto > 0 && this.formValue.tipocambio > 0 ) {
        //     this.formValue.montodolar = this.formValue.monto / this.formValue.tipocambio;
        //    }
       }
       if (id === 2) {
        this.etiquetaMonto="Monto Soles";
        // if (this.formValue.monto > 0 && this.formValue.tipocambio > 0 ) {
        //     this.formValue.montodolar = this.formValue.monto * this.formValue.tipocambio;
        //    }
       }
    }

    calcularDolaresM(event: any) {
        console.log('calcularDolaresM', event.value);

        // if (event.value > 900000000) {
        //     this.messageService.add({severity: 'info', detail: "Tipo de Cambio no debe ser mayor a 9" });
        //     return;
        // }

        if (this.formValue.tipocambio == 0) {
            return;
        }


        if (this.formValue.idmoneda == 1) {
            this.formValue.montodolar = event.value / this.formValue.tipocambio;
        }else{
            this.formValue.montodolar = event.value * this.formValue.tipocambio;
        }
    }

    calcularDolaresT(event: any) {
        console.log('calcularDolaresT', event.value);
        // if (event.value > 9) {
        //     this.messageService.add({severity: 'info', detail: "Tipo de Cambio no debe ser mayor a 9" });
        //     return;
        // }

        if (this.formValue.monto == 0) {
            return;
        }

        if (this.formValue.idmoneda == 1) {
            this.formValue.montodolar = this.formValue.monto / event.value;
        }else{
            this.formValue.montodolar = this.formValue.monto * event.value;
        }
    }

    selectedCities: any[] = [];
    draggedBlock : any;
    starter: number = 0;

    dragStart(task: any, i:  number) {
        this.draggedBlock = task;
        this.starter = i;
        console.log("Start: " + i);
    }

    dragEnd() {
        this.draggedBlock = null;
    }

    drop(event: any,  i:  number) {
        console.log("Drop: " + i);
        this.formValue.taskList.tasks.splice(this.starter, 1);
        this.formValue.taskList?.tasks.splice(i, 0, this.draggedBlock);
    }

    setFechaMinTarea(event: Date){
        this.minDateValueTarea = event;
    }

    setFechaMaxTarea(event: Date){
        this.maxDateValueTarea = event;
    }
}

