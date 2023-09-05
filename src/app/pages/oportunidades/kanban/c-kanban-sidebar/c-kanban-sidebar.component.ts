import { Component, OnDestroy, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { KanbanCard, Comments, ListName, Tasks, Contacto, Cliente, Moneda, Assignees } from '@interfaces';
import { CKanbanAppComponent } from '../c-kanban.component';
import { Subscription, isEmpty } from 'rxjs';
import {  ConfirmationService, MenuItem, Message, MessageService } from 'primeng/api';
//import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { KanbanService } from '../service/kanban.service';
//import { Member } from '@interfaces';
import { MemberService } from '../service/member.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesApp } from '@constantes';

@Component({
    selector: 'c-kanban-sidebar',
    templateUrl: './c-kanban-sidebar.component.html',
    styleUrls: ['./c-kanban-sidebar.component.scss'],
})
export class CKanbanSidebarComponent implements OnDestroy {

    @Output() actualizarKanban = new EventEmitter<string>();
    card: KanbanCard = {id:'0', monto: 0, taskList: {title: 'Lista de tareas sin título', tasks: []}};
    formValue!: KanbanCard;
    listId: string = '';
    headerTitle: string = '';
    filteredAssignees: Assignees[] = [];
    filteredContac: Contacto[] = [];
    assignees: Assignees[] = [];
    contacs: Contacto[] = [];
    contacto: Contacto = {idcontacto: 0, nombrecontacto: '', cargo: '',image:'', telefono:'' };
    clientes: any[] = [];
    filteredClientes: any[] = [];
    newComment: Comments = { idcomentario:0, name: 'Juan José', text: '', image:'ivanmagalhaes.png' };
    newTask: Tasks = { idtarea:0, text: '', completed: false, fechafin: ''};
    comment: string = '';
    taskContent: string = '';
    timeout: any = null;
    showTaskContainer: boolean = false;
    menuItems: MenuItem[] = [];
    listNames: ListName[] = [];
    cardSubscription: Subscription;
    listSubscription: Subscription;
    //$listSubcription: Subscription[] = [];
    listNameSubscription: Subscription;
    display: boolean = false;
    disabledCli: boolean = false;
    Clientes: Cliente []=[];
    Monedas: Moneda []=[];
    selectedCliente: Cliente | undefined;
    //selectedCliente: any = null;
    msgs1: Message[] = [];
    listaContacInicial: any = undefined;
    contactoNew!: Contacto;

    @ViewChild('inputTitle') inputTitle!: ElementRef;
    @ViewChild('inputTaskListTitle') inputTaskListTitle!: ElementRef;
    @ViewChild('inputTaskList') inputTaskList!: ElementRef;

    @Output() TaskList = new EventEmitter<any>();
    @Output() contactos = new EventEmitter<any>();

    blockedDocument: boolean = false;

    registerForm:any= FormGroup;
    submitted = false;
    IdContacto: number = 0;
    // errorTitulo: boolean = false;
    // errorDescripcion: boolean = false;
    // errorFechaInicio: boolean = false;
    // errorMonto: boolean = false;
    // errorCliente: boolean = false;
    errorMensaje: string = "";

    constructor(
        public parent: CKanbanAppComponent,
        private memberService: MemberService,
        private kanbanService: KanbanService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private formBuilder: FormBuilder
    ) {
        this.listaAsignados();
        this.listaClientes();
        this.listaMonedas();
        this.listaContactos();

        this.cardSubscription = this.kanbanService.selectedCard$.subscribe(
            (data) => {
                this.card = data;
                this.formValue = { ...data };

                if(data.id == '0'){
                    this.disabledCli = false;
                }else{
                    this.disabledCli = true;
                }
            }
        );
        this.listSubscription = this.kanbanService.selectedListId$.subscribe(
            (data) => (this.listId =  data));
        this.listNameSubscription = this.kanbanService.listNames$.subscribe(
            (data) => (this.listNames = data)
        );
    }

    get f() { return this.registerForm.controls; }

    guardarContacto() {
        this.submitted = true;
        //console.log('lista antes', this.formValue.contactos);
        // deténgase aquí si el formulario no es válido
        if (this.registerForm.invalid) {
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
                nombrecontacto : this.registerForm.value.nombrecontacto,
                email : this.registerForm.value.email,
                telefono: this.registerForm.value.telefono,
                cargo:this.registerForm.value.cargo,
                image: "ivanmagalhaes.png",
            });
            this.contactos.emit(this.formValue.contactos);
            this.display=false;
        }
    }

    ngOnInit() {

        //Agregar validaciones de formulario
        this.registerForm = this.formBuilder.group({
        nombrecontacto: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        telefono: ['', [Validators.required]],
        cargo: ['', [Validators.required]],
        });
      }

      onSelect(event: any){
        console.log( event );
      }

    ngOnDestroy() {
        this.cardSubscription.unsubscribe();
        this.listSubscription.unsubscribe();
        this.listNameSubscription.unsubscribe();
        clearTimeout(this.timeout);
    }

    close() {
        this.parent.sidebarVisible = false;
        this.resetForm();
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

        for (let i = 0; i < this.contacs.length; i++) {
            let contac = this.contacs[i];
            if (
                contac.nombrecontacto &&
                contac.nombrecontacto.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(contac);
            }
        }
        this.filteredContac = filtered;
    }

    onComment(event: Event) {
        event.preventDefault();
        if (this.comment.trim().length > 0) {
            this.newComment = { ...this.newComment, text: this.comment };
            this.formValue?.comments?.unshift(this.newComment);
            this.comment = '';
        }
    }

    onSave(event: any) {
        event.preventDefault();
        if (this.validarDatos())
        {
            console.log("errorMensaje : ", this.errorMensaje);
            //alert(this.errorMensaje);
            this.msgs1 = [
                {severity: 'error', summary: 'Error Message', detail: this.errorMensaje}
            ];

            //this.messageService.add({severity: 'error', summary: 'Error Message', detail: this.errorMensaje });
            //this.messageService.add({severity:'success', summary:'Service Message', detail:'Via MessageService'});

            // this.messageService.clear();
            // this.messageService.add({
            //     severity: 'error',
            //     summary: 'Error',
            //     detail: this.errorMensaje
            // })
            return;
        }

        let objectPriority ={
            color : "",
            title : "",
        }

        this.card = { ...this.formValue };
        this.card.priority = objectPriority;
        this.card.idlista = parseInt(this.listId);

        const $updateCard = this.kanbanService.updateCard(this.card, this.listId)
            .subscribe({
                next: (rpta:any) => {
                   console.log("rpta updateCard : ", rpta);
                   if (rpta.procesoSwitch == 0){
                    console.log("rpta entro : ", rpta.procesoSwitch);
                    this.actualizarKanban.emit();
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
                    console.log("rpta updateCard complete ");
                    this.close();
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
                        detail: constantesApp._mensajes.msgErrorGenerico
                    })
                },
                complete:() => {
                    console.log("rpta deleteCard complete ");
                    this.close();
                 }
            });
    }

    eliminarCard(event: Event) {
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            target: event.target || new EventTarget,
            message: '¿Estás seguro de Eliminar la Oportunidad '+ '<b>'+this.card.title +'</b>'+ '?',
            icon: 'pi pi-exclamation-triangle text-yellow-500 text-6xl',
            accept: () => {
                this.onDelete();
                this.resetForm();
            }
        });
    }

    resetForm() {
        this.formValue = {
            id: '0',
            //idcliente:'',
            taskList: { title: 'Lista de tareas sin título', tasks: [] },
        };
    }

    addTaskList() {
        this.showTaskContainer = !this.showTaskContainer;

        if (!this.showTaskContainer) {
            return;
        } else if (!this.formValue.taskList) {
            let id = this.kanbanService.generateId();
            this.formValue = {
                ...this.formValue,
                taskList: { id: id, title: 'Tareas', tasks: [] },
            };
        }
    }

    addTask(event: Event) {
        event.preventDefault();
        let fecha = new Date();
        let desdeStr = `${fecha.getDate()}/${('0'+(fecha.getMonth()+1)).slice(-2)}/${fecha.getFullYear()}`;


        if (this.taskContent.trim().length > 0) {
            //console.log('Agregar Tarea...', this.taskContent.trim().length);
            this.newTask = { idtarea:0, text: this.taskContent, completed: false, fechafin: desdeStr };
            this.formValue.taskList?.tasks.unshift(this.newTask);
            this.taskContent = '';
            console.log('Nueva Tarea...', this.newTask);
            this.calculateProgress();
        }
    }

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
        this.submitted = false;
        this.registerForm.reset();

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
            this.registerForm.get('nombrecontacto').setValue(contac.nombrecontacto);
            this.registerForm.get('email').setValue(contac.email);
            this.registerForm.get('telefono').setValue(contac.telefono);
            this.registerForm.get('cargo').setValue(contac.cargo);

        }
        this.display=true;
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
                console.log('Cálculo...' , completed / this.formValue.taskList.tasks.length);
            }

           console.log('completas...' ,completed);
           console.log('tareas...' ,this.formValue.taskList.tasks.length);
           //console.log('Cálculo...' , completed / this.formValue.taskList.tasks.length);
        }
    }

    validarDatos():boolean{
        let _error = false;
        this.errorMensaje="";

        /*console.log("title : ", this.formValue.title);
        console.log("description : ", this.formValue.description);
        console.log("monto : ", this.formValue.monto);
        console.log("startDate : ", this.formValue.startDate);
        console.log("idcliente : ", this.formValue.idcliente);*/

        // this.errorTitulo = false;
        // this.errorDescripcion = false;
        // this.errorFechaInicio = false;
        // this.errorMonto = false;
        // this.errorCliente= false;

           if (this.formValue.title === "Oportunidad sin título")
           {
                this.errorMensaje="Debe Ingresar Titulo...!";
                _error = true;
           }

           if (!_error && this.formValue.idcliente === 0)
           {
                this.errorMensaje="Debe Ingresar Cliente...!";
                _error = true;
           }

           if (!_error && (this.formValue.monto === 0 || this.formValue.monto === null))
            {
                this.errorMensaje="Debe Ingresar Monto...";
                _error = true;
            }

           if (!_error && (this.formValue.description === "" || this.formValue.description === " "))
           {
                this.errorMensaje="Debe Ingresar Descripción...!";
                _error = true;
           }

           if ( !_error && (this.formValue.startDate === "" || this.formValue.startDate === " "))
           {
                this.errorMensaje="Debe Ingresar Fecha de Inicio...!";
                _error = true;
           }



           return _error;
         }

    listaClientes() {
        let tiporol ="CLI";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Clientes = rpta;

            if (!rpta.estado) {
                this.messageService.clear();
                this.messageService.add({
                severity: 'info',
                summary: 'Info Clientes',
                detail: constantesApp._mensajes.msgErrorGenerico,
                });
                return;
            }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
            //this.Clientes.push($listarClientes);
    }

    listaMonedas() {
        this.kanbanService.obtenerMonedas().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.Monedas = rpta;

            if (!rpta.estado) {
                this.messageService.clear();
                this.messageService.add({
                severity: 'info',
                summary: 'Info Monedas',
                detail: constantesApp._mensajes.msgErrorGenerico,
                });
                return;
            }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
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

            if (!rpta.estado) {
                this.messageService.clear();
                this.messageService.add({
                severity: 'info',
                summary: 'Info Usuarios',
                detail: constantesApp._mensajes.msgErrorGenerico,
                });
                return;
            }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }

    listaContactos() {
        this.kanbanService.obtenerContactos().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.contacs = rpta;

            if (!rpta.estado) {
                this.messageService.clear();
                this.messageService.add({
                severity: 'info',
                summary: 'Info Contactos',
                detail: constantesApp._mensajes.msgErrorGenerico,
                });
                return;
            }

            },
            error: (err) => {
            console.info('error : ', err);
            this.messageService.clear();
            this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: constantesApp._mensajes.msgErrorGenerico,
            });
            },
            complete: () => {
            },
        });
    }
}

