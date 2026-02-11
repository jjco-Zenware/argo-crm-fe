import { Component, OnDestroy, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { KanbanCard, Comments, ListName, Tasks, Contacto, Cliente, Moneda, Assignees, Users, TareaAsignado, TaskList, Marca, RegOportunidadExt, Plan } from '@interfaces';
import { CKanbanAppComponent } from '../c-kanban.component';
import { Subscription } from 'rxjs';
import {  ConfirmationService, MenuItem, Message, MessageService } from 'primeng/api';
import { KanbanService } from '../service/kanban.service';
import { MemberService } from '../service/member.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { constantesLocalStorage, mensajesQuestion } from '@constantes';
import { UtilitariosService } from 'src/app/services/utilitarios.service';
import { CListadoFileComponent } from '../../listaoportunidades/c-listado-file/c-listado-file.component';
import { DialogService } from 'primeng/dynamicdialog';
import { CKanbanSolicitudComponent } from '../c-kanban-solicitud/c-kanban-solicitud.component';
import { OportunidadService } from '../../listaoportunidades/service/oportunidad.service';
import { SharedAppService } from '@sharedAppService';
import { Router } from '@angular/router';
import { co, s } from '@fullcalendar/core/internal-common';

@Component({
    selector: 'c-kanban-sidebar',
    templateUrl: './c-kanban-sidebar.component.html',
    styleUrls: ['./c-kanban-sidebar.component.scss'],
})
export class CKanbanSidebarComponent implements OnDestroy {

    @Output() actualizarKanban = new EventEmitter<string>();
    @Output() verCotizacion = new EventEmitter<any>();
    @Output() verBussines = new EventEmitter<any>();
    @Output() verTareas = new EventEmitter<any>();
    card: KanbanCard = {id:'0', idlista:1 , monto: 0, tipocambio:0, dueDate:'', taskList: {title: 'Lista de tareas sin título', tasks: []}, fecampliacion: ''};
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
    contacto: Contacto = {idcontacto: 0, idcliente:0, nombrecontacto: '', cargo: '',image:'', telefono:''};
    clientes: any[] = [];
    //lstclientes: any[] = [];
    filteredClientes: any[] = [];
    newComment: Comments = { idcomentario:0, name: constantesLocalStorage.nombreUsuario, text: '', image: constantesLocalStorage.imagen, fechareg:'' };
    newTask: Tasks = { idtarea:0,sidtarea:'', text: '', completed: false, fechafin: '',fechaini: '', nroorden:0,  asignados: [], horafin: '00:00',horaini: '00:00'};
    newPlan: any;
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
    registroVisible: boolean = false;
    registroVisibleTarea: boolean = false;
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
    _nroorden: number = 0;
    editcombo: boolean = true;
    //_idcliente: number = 0;
    lstProveedores: Cliente[] = [];
    lstMarcas: Marca[] = [];
    lstTipoRol:any;

    filteredPreventas: Assignees[] = [];
    preventas: Assignees[] = [];    
    verjustificacion: boolean = false;
    verfecAmplia: boolean = false;
    lstAcciones: Plan[] = [];
    lstAccionfilter: Plan[] = [];

    @ViewChild('inputTitle') inputTitle!: ElementRef;
    @ViewChild('inputTaskListTitle') inputTaskListTitle!: ElementRef;
    @ViewChild('inputTaskList') inputTaskList!: ElementRef;

    @Output() TaskList = new EventEmitter<any>();
    @Output() contactos = new EventEmitter<any>();
    @Output() registroExt = new EventEmitter<any>();

    blockedDocumentk: boolean = false;

    registerFormRegistro: any= FormGroup;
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
    mensajeSpinner: string = "Actualizando...!";
    headerTarea?: string;
    lstRegistros!: any[];
    IdRegistro: any;
    paramRegistro: string = "";
    usuario: number = constantesLocalStorage.idusuario;
    minimaFechaAmpli!: Date;
    isMoneda: boolean = false;
    verTeamPreventa: boolean = false;    
    accionVisible: boolean = false;

    listaRegistroInicial: any = undefined;
    regoportunidadesext: RegOportunidadExt ={ idregoportunidadext: 0, numregoportunidad: '', idoportunidad: '0', fechavence: '', idusuario: 0, idmarca:0, idproveedor:0, nommarca: '', nomproveedor: '' };
    nroindex!: number;
    codigoplan!: number;
    lstTipoProducto: any[] = [];

    setSpinner(valor: boolean) {
        this.blockedDocumentk = valor;
        }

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

    lstEnti = [
        { id:'P', name: 'PRIVADO' },
        { id: 'E', name: 'ESTADO' },
    ];

    constructor(
        public parent: CKanbanAppComponent,
        private memberService: MemberService,
        private kanbanService: KanbanService,
        private confirmationService: ConfirmationService,
        private messageService: MessageService,
        private formBuilder: FormBuilder,
        public dialogService: DialogService,
        private utilitariosService: UtilitariosService,
        private serviceOportunidad: OportunidadService,
        private serviceSharedApp: SharedAppService,
        protected router: Router,
    ) {
        this.cardSubscription = this.kanbanService.selectedCard$.subscribe(
            (data) => {
                this.card = data;
                console.log('this.data...', data );

                if(data.id == '0'){
                    this.disabledCli = false;
                    data.startDate = this.utilitariosService.obtenerFechaActualFormat();
                    this.minDateValue = this.utilitariosService.obtenerFechaActual();
                    this.gettipocambiodia();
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
                    this.verjustificacion = true;
                    this.verfecAmplia = true;
                    this.isMoneda = false;
                }else{
                    this.cambioDolaresK(data.idmoneda);
                    this.minimaFechaAmpli = new Date(this.utilitariosService.formatFecha(this.formValue.dueDate));
                    console.log('this.minimaFechaAmpli...', this.minimaFechaAmpli );
                    if (this.formValue.fecampliacion === '01/01/1900' || this.formValue.fecampliacion === null) {
                        this.formValue.fecampliacion = '';
                        this.verjustificacion = true;
                        this.verfecAmplia = false;
                    }else{
                        this.verfecAmplia = true;
                        this.verjustificacion = true;
                    }
                    this.isMoneda = true;
                    
                }
                console.log('this.formValue...', this.formValue );
                this.lstAcciones = this.formValue.planes ? this.formValue.planes : [ ];

                this.minDateValueTarea = new Date(this.utilitariosService.formatFecha(this.formValue.startDate || ''));
                if (this.formValue.fecampliacion === '') {
                    this.maxDateValueTarea = new Date(this.utilitariosService.formatFecha(this.formValue.dueDate || ''));
                }else{
                    this.maxDateValueTarea = new Date(this.utilitariosService.formatFecha(this.formValue.fecampliacion || ''));
                }
                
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
    get formRegistro() { return this.registerFormRegistro.controls; }

    ngOnInit(): void {
        this.asignadosTareas = [];
        this.listaProveedores();
        this.listaAsignados();
        this.listaPreVentas();
        this.listaClientes();
        this.listaUsuarios();
        this.listaMonedas();
        this.listarMarcas();
        this.listarItemsTabla();
        this.listaTipoProducto();

        this.createFormContacto();
        this.createFormCliente();
        this.createFormRegistro();

        if (constantesLocalStorage.idperfil === 2) {
            this.verTeamPreventa = true;
        }else{
            this.verTeamPreventa = false;
        }
        
    }

    createFormContacto() {
        //Agregar validaciones de formulario
        this.registerFormContacto = this.formBuilder.group({
        nombrecontacto: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        telefono: ['', [Validators.required]],
        cargo: ['', [Validators.required]],
        tiporol: ['', [Validators.required]],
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
        tipoentidad: [{ value: null, disabled: false }, [Validators.required]],
        idtipoprod: [{ value: null, disabled: false }],
        codigoproyecto: [{ value: null, disabled: false }],
        proyecto_cod: [{ value: null, disabled: false }]
        });
    }

    createFormRegistro() {
        //Agregar validaciones de formulario
        this.registerFormRegistro = this.formBuilder.group({
        fechavence: [{ value: this.utilitariosService.obtenerFechaActual(), disabled: false }],
        numregoportunidad: ['', [Validators.required]],
        idproveedor: ['', [Validators.required]],
        idmarca: ['', [Validators.required]],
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
            const _nomtiporol =this.lstTipoRol.filter((x: { iditem: any; })=>x.iditem === this.registerFormContacto.value.tiporol)[0].valoritem;
            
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
                tiporol:this.registerFormContacto.value.tiporol,
                nomtiporol: _nomtiporol,
                image: "ivanmagalhaes.png",
            });
            this.contactos.emit(this.formValue.contactos);
            this.contactoVisible=false;
        }
    }

    guardarRegistro() {
        this.submitted = true;
        // deténgase aquí si el formulario no es válido
        if (this.registerFormRegistro.invalid) {
            return;
        }
        //Verdadero si todos los campos están llenos
        if(this.submitted)
        {
            const _nomproveedor =this.lstProveedores.filter(x=>x.idcliente === this.registerFormRegistro.value.idproveedor)[0].razonsocial;
            const _nommarca =this.lstMarcas.filter(x=>x.idmarca === this.registerFormRegistro.value.idmarca)[0].nommarca;

            console.log('this.IdRegistro',this.IdRegistro);
            console.log('this.formValue.id',this.formValue.id);
            console.log('this.registerFormRegistro',this.registerFormRegistro.value);

            if (this.IdRegistro !== 0) {
                for (let i = 0; i < this.listaRegistroInicial.length; i++) {
                    if (this.IdRegistro === this.listaRegistroInicial[i].idregoportunidadext) {
                        this.formValue?.regoportunidadesext?.splice(i, 1);
                    }
                }
            }

            if (this.IdRegistro === 0 && this.paramRegistro === "E") {
                console.log('entro listaRegistroInicial', this.listaRegistroInicial);
                for (let i = 0; i < this.listaRegistroInicial.length; i++) {
                    if (this.IdRegistro === this.listaRegistroInicial[i].idregoportunidadext && this.nroindex === i) {
                        console.log('entro', this.listaRegistroInicial[i].idregoportunidadext, i);
                        this.formValue?.regoportunidadesext?.splice(i, 1);
                    }
                }
            }

            console.log('this.antes', this.regoportunidadesext);

            this.regoportunidadesext ={
                idregoportunidadext: this.IdRegistro,
                numregoportunidad : this.registerFormRegistro.value.numregoportunidad,
                idoportunidad : this.formValue.id,
                fechavence: this.registerFormRegistro.value.fechavence,
                idusuario: constantesLocalStorage.idusuario,
                idmarca: this.registerFormRegistro.value.idmarca,
                idproveedor: this.registerFormRegistro.value.idproveedor,
                nommarca:_nommarca,
                nomproveedor:_nomproveedor
            }
            console.log('this.regoportunidadesext', this.regoportunidadesext);

            this.formValue.regoportunidadesext?.unshift(this.regoportunidadesext);
            console.log('regoportunidadesext', this.formValue.regoportunidadesext);
            //this.registroExt.emit(this.formValue.regoportunidadesext);
            this.registroVisible=false;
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
            acceptLabel: 'Si',
            rejectLabel: 'No',
            //target: event.target || new EventTarget,
            message: '¿Estás seguro Salir de la Oportunidad?',
            //icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.parent.sidebarVisible = false;
                this.resetForm();
            }
        });

    }

    filterPreventas(event: any) {
        let filtered: Assignees[] = [];
        let query = event.query;

        for (let i = 0; i < this.preventas.length; i++) {
            let preventa = this.preventas[i];
            if (
                preventa.name &&
                preventa.name.toLowerCase().indexOf(query.toLowerCase()) == 0
            ) {
                filtered.push(preventa);
            }
        }

        this.filteredPreventas = filtered;
        console.log('this.filteredPreventas...', this.filteredPreventas);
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
        console.log('this.filteredAssignees...', this.filteredAssignees);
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
        if (this.validarDatos())
        {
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

        let fecampliacion = this.formValue.fecampliacion;
        let dueDate = this.formValue.dueDate;
        let prcannio = 0;

        if (fecampliacion.length > 10) {
            fecampliacion = this.utilitariosService.obtenerFechaFormateadoDMA(fecampliacion);
            prcannio = parseInt(fecampliacion.substring(6,10));
        }
        if (dueDate.length > 10) {
            dueDate = this.utilitariosService.obtenerFechaFormateadoDMA(dueDate);
            prcannio = parseInt(dueDate.substring(6,10));
        }

        this.card = { ...this.formValue, fecampliacion , dueDate, prcannio, planes: this.lstAcciones };
        this.card.priority = objectPriority;
        this.card.idlista = parseInt(this.listId);

        console.log("card xxxx: ", this.card);
        

        if (this.card.id === '0') {
            this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            message: '¿Estás seguro de Grabar la Oportunidad con esta Fecha de Cierre ' + fecampliacion + ' y con esta Moneda' +  ' ?',
            acceptLabel: 'Si',
            rejectLabel: 'No',
            accept: () => {
                this.grabarOportunidad();
            }
        });
        }else{
            this.grabarOportunidad();
        }

        
    }
    grabarOportunidad() {
        this.setSpinner(true);
        this.isLoading = true;
        const $updateCard = this.kanbanService.prcCard(this.card, this.listId)
            .subscribe({
                next: (rpta:any) => {
                    console.log('onSave', rpta);
                   if (rpta.procesoSwitch === 0){
                    this.isLoading = false;
                    this.actualizarKanban.emit('');
                    this.setSpinner(false);
                    this.messageService.add({ severity: 'success', summary: 'OK...', detail: rpta.mensaje });
                    if (this.formValue.id === '0') {
                        this.formValue.id = rpta.resultProceso;
                        this.enviarCorreoAsignacion();
                    }

                    this.oportunidadTraerUno();
                   }else{
                    this.isLoading = false;
                    this.setSpinner(false);
                    this.messageService.add({ severity: 'error', summary: 'Error...', detail: rpta.mensaje });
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
                    //this.oportunidadTraerUno();
                    //this.parent.sidebarVisible = false;
                //this.resetForm();
                 }
            });
    }

    oportunidadTraerUno(){
        this.setSpinner(true);
        this.kanbanService.oportunidadTraeruno(this.formValue.id).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.log('oportunidadTraerUno', rpta);
                this.formValue = { ...rpta };
                this.cambioDolaresK(rpta.idmoneda);
                this.minimaFechaAmpli = new Date(this.utilitariosService.formatFecha(this.formValue.dueDate));
                if (this.formValue.fecampliacion === '01/01/1900' || this.formValue.fecampliacion === null) {
                        this.formValue.fecampliacion = '';
                        this.verjustificacion = true;
                        this.verfecAmplia = false;
                    }else{
                        this.verfecAmplia = true;
                        this.verjustificacion = true;
                    }
            },
                error: (err) => {
                    this.setSpinner(false);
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
                    //this.actualizarKanban.emit(rpta.resultProceso);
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
            acceptLabel: 'Si',
            rejectLabel: 'No',
            //icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.onDelete();
                //this.resetForm();
            }
        });
    }

    resetForm() {
        this.formValue = {
            id: '0',
            monto:0,
            tipocambio:0,
            dueDate:'',
            taskList: { title: 'Lista de tareas sin título', tasks: [] },
            fecampliacion: '',
        };

    }

    addTask(event: Event) {
        event.preventDefault();
        const desdeStr = this.utilitariosService.obtenerFechaActualFormat();
        this.minDateValueTarea = this.utilitariosService.obtenerFechaActual();
        console.log('this.minDateValueTarea...', this.minDateValueTarea);
        console.log('desdeStr...', desdeStr);

        const inroorden = this.formValue.taskList.tasks.length + 1;

        if (this.taskContent.trim().length > 10) {
            this.newTask = { idtarea:0, sidtarea:'', text: this.taskContent, completed: false, fechafin: '',fechaini: '',horafin: '00:00',horaini: '00:00', nroorden:inroorden,  asignados: [ { idasignado: constantesLocalStorage.idusuario, name: constantesLocalStorage.nombreUsuario, image:constantesLocalStorage.imagen, idtarea:0 }] };
            this.formValue.taskList?.tasks.unshift(this.newTask);
            this.taskContent = '';
            this.calculateProgress();
        }else{
            this.messageService.add({severity: 'info', detail: "Debe Ingresar más de 10 Carácteres." });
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
            this.IdContacto = contac.idcontacto;
            this.registerFormContacto.get('nombrecontacto').setValue(contac.nombrecontacto);
            this.registerFormContacto.get('email').setValue(contac.email);
            this.registerFormContacto.get('telefono').setValue(contac.telefono);
            this.registerFormContacto.get('cargo').setValue(contac.cargo);
            this.registerFormContacto.get('tiporol').setValue(contac.tiporol);

        }
        this.contactoVisible=true;
    }

    crearRegistro(){
        this.submitted = false;
        this.registerFormRegistro.reset();
        this.listaRegistroInicial = this.formValue.regoportunidadesext;
        this.IdRegistro = 0;
        this.paramRegistro= "N";
        this.headerTitle = "Nuevo Registro";
        this.registroVisible=true;
    }

    editarRegistro(data:any, index:number){
        console.log(data);
        this.nroindex = index;
        this.submitted = false;
        this.registerFormRegistro.reset();
        this.listaRegistroInicial = this.formValue.regoportunidadesext;
        this.paramRegistro= "E";
        this.headerTitle = "Editar Registro";

        this.IdRegistro = data.idregoportunidadext;
        this.registerFormRegistro.patchValue(data);

        this.registroVisible=true;
    }

    eliminarRegistro(data:any, index:number){
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            message: '¿Estás seguro de Eliminar el Registro?',
            icon: 'pi pi-exclamation-triangle text-3xl',
            acceptLabel: 'Si',
            rejectLabel: 'No',
            accept: () => {
                this.formValue?.regoportunidadesext?.splice(index, 1);
            }
        });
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
        console.log('this.formValue...', this.formValue);

           if (this.formValue.title === "" || this.formValue.title === " " || this.formValue.title === undefined)
           {
                this.errorMensaje="Ingresar Titulo...!";
                _error = true;
           }

           if (!_error && this.formValue.idcliente === 0)
           {
                this.errorMensaje="Ingresar Cliente...!";
                _error = true;
           }

           if (!_error && (this.formValue.idtipoprod === 0 || this.formValue.idtipoprod === null))
            {
                this.errorMensaje="Seleccionat Producto/Servicio...";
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

            if (!_error && (this.formValue.regoportunidadesext?.length ?? 0) === 0) {
               this.errorMensaje = "Ingresar Registro en la Marca...!";
               _error = true;
           }

           if ( !_error && (this.formValue.fecampliacion !== "" )) {
               if (this.formValue.justificacion === null || this.formValue.justificacion === " " ) {
                   this.errorMensaje="Ingresar Justificación...!";
                   _error = true;
               }
           }

           if (!_error) {

            console.log('utilitariosService', this.utilitariosService.obtenerFechaFormateado(this.formValue.dueDate));
            let fecha = this.utilitariosService.obtenerFechaFormateado(this.formValue.dueDate);
            //let fecha = this.formValue.dueDate;

            console.log('fecha', fecha);

            console.log('this.formValue.dueDate', this.formValue.dueDate);
            let mes = fecha.substring(3,5);
            let dia = fecha.substring(0,2);
            let anio = fecha.substring(6,10);
            let _fecha = mes+'/'+dia+'/'+anio;
            var fechaFinOportunidad = new Date(_fecha);
            console.log('fechaFinOportunidad', fechaFinOportunidad);

            for (let i = 0; i < this.formValue.taskList.tasks.length; i++) {

            let _mes = this.formValue.taskList.tasks[i].fechafin.substring(3,5);
            let _dia = this.formValue.taskList.tasks[i].fechafin.substring(0,2);
            let _anio = this.formValue.taskList.tasks[i].fechafin.substring(6,10);
            let _fechax = _mes+'/'+_dia+'/'+_anio;

            var fechaFinTarea = new Date(_fechax);
            console.log('fechaFinTarea', fechaFinTarea);

                if (this.formValue.taskList.tasks[i].fechaini === "" ||this.formValue.taskList.tasks[i].fechaini === " " ) {
                   this.errorMensaje="Ingresar Fecha Inicial de la Tarea...!";
                   _error = true;
                }
                if (this.formValue.taskList.tasks[i].fechafin === "" ||this.formValue.taskList.tasks[i].fechafin === " " ) {
                   this.errorMensaje="Ingresar Fecha Final de la Tarea...!";
                   _error = true;
                }
                if (  fechaFinTarea > fechaFinOportunidad) {
                    this.errorMensaje="Fecha Final de la Tarea debe ser menor al de la Oportunidad...!";
                    _error = true;
                }

              }
           }

           //this.formValue.taskList?.tasks
           return _error;
         }

        listarMarcas() {
        this.serviceOportunidad.obtenerMarcas().subscribe({
            next: (rpta: any) => {
            this.lstMarcas = rpta;
            },
            error: (err) => {
            console.info('error : ', err);
            this.serviceSharedApp.messageToast()
            },
            complete: () => {
            },
        });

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

    listaProveedores() {
        let tiporol ="PRO";
        this.kanbanService.obtenerClientes(tiporol).subscribe({
            next: (rpta: any) => {
            console.info('listaProveedores : ', rpta);
            this.lstProveedores = rpta;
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
        console.log('getContactos', idcliente);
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
                this.assignees = rpta;
                this.assigneesTarea = rpta;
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

    listaPreVentas() {
        this.kanbanService.listaPreVentas().subscribe({
            next: (rpta: any) => {
                console.log('listaPreVentas',rpta);
                this.preventas = rpta;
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
        this._nroorden = task.nroorden;
        this.asignadosTareas = task.asignados;
        this.headerTitle= 'Asignados de la Tarea';
        this.headerTarea= 'Tarea: ' + task.text;
        this.asignadosTareaVisible = true;
    }

    aceptarAsignado()  {
        console.log(' this.asignadosTareas.length....', this.asignadosTareas.length);
        if (this.asignadosTareas.length === 0) {
            this.messageService.add({severity: 'info', detail: "Como mínimo la tarea debe tener un Asignado" });
            return;
        }
        for (let x = 0; x < this.formValue.taskList?.tasks.length; x++) {
            if (this.formValue.taskList.tasks[x].idtarea == this.idtarea
             && this.formValue.taskList.tasks[x].nroorden == this._nroorden)
             {    //identificamos la tarea
                this.formValue.taskList.tasks[x].asignados=[]; //limpiamos array de asigandos de la tarea
                for (let z = 0; z < this.asignadosTareas.length; z++) {
                    this.formValue.taskList.tasks[x].asignados.unshift(this.asignadosTareas[z]); //agregamos asignados a la tarea
                }
            }
        }
        console.log('this.formValue.taskList?.tasks....',this.formValue.taskList.tasks);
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
       //this.formValue.tipocambio = 0;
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
        //console.log('calcularDolaresM', event.value);

        if (event.value > 900000000) {
            this.messageService.add({severity: 'info', detail: "Tipo de Cambio no debe ser mayor a " });
            this.formValue.monto = 0
            return;
        }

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
        //console.log('calcularDolaresT', event.value);
        if (event.value > 9) {
            this.messageService.add({severity: 'info', detail: "Tipo de Cambio no debe ser mayor a 9" });
            //this.formValue.tipocambio = 0
            return;
        }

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

    // setFechaMinTarea(event: Date){
    //     this.minDateValueTarea = event;
    // }

    // setFechaMaxTarea(event: Date){
    //     this.maxDateValueTarea = event;
    // }

    anexosT(dato: any, param: string) {
        console.log("anexos : ", dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { idoportunidad: this.formValue.id , codtipoproc: 3, idnroproceso: dato.idtarea, parametro: param, texto: dato.text},
            header: this.formValue.title,
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
        });
    }

    anexosK(dato: any, param: string) {
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { idoportunidad: this.formValue.id , codtipoproc: 1, idnroproceso: 0, parametro: param},
            header: this.formValue.title,
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
        });
    }

    Quote(data: any) {
        //this.parent.sidebarVisible = false;
        this.verCotizacion.emit(data);
    }

    businessCase(data: KanbanCard) {
        this.verBussines.emit(data);
    }

    crearProyecto(data: any) {
        console.log('crearProyecto...', data);
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            acceptLabel: 'Si',
            rejectLabel: 'No',
            //target: event.target || new EventTarget,
            message: '¿Desea Generar Código de Proyecto.?',
            icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.generarCodigo(data);
            }
        });
    }

    generarCodigo(data: any){
        const objeto = {
            idtipoproyecto: 1,
            idoportunidad: data.id,
            idrequerimiento: 0,
            nomproyecto: data.title,
            descripcion: data.description,
            idusuario: constantesLocalStorage.idusuario
        }
        console.log('objeto...', objeto);
        this.serviceOportunidad.newProyecto(objeto).subscribe({
            next: (rpta: any) => {
                console.log('generarCodigo...', rpta);
                if (rpta.procesoSwitch === 0){
                    this.messageService.add({ severity: 'success', summary: 'OK...', detail: rpta.mensaje }); 
                    this.oportunidadTraerUno();
                  }else{
                  this.messageService.add({ severity: 'error', summary: 'Error...', detail: rpta.mensaje });
                  }
            },
            error: (err) => {
            console.info('error : ', err);
            this.serviceSharedApp.messageToast()
            },
            complete: () => {
            },
        });
    }

    solicitarOC(data: any) {
        // this.parent.sidebarVisible = false;
        // this.verCotizacion.emit(data);
        const ref = this.dialogService.open(CKanbanSolicitudComponent, {
            data: data,
            header: 'N° ' + data.id +' - '+ data.title,
            closeOnEscape: false,
            styleClass: 'testDialog',
            width: '60%'
        });
    }

    anexosC(dato: any) {
        console.log("Comentario : ", dato);
        const ref = this.dialogService.open(CListadoFileComponent, {
            data: { idoportunidad: this.formValue.id , codtipoproc: 4, idnroproceso: dato.idcomentario, texto: dato.text},
            header: this.formValue.title,
            styleClass: 'testDialog',
            closeOnEscape: false,
            closable: true,
        });
    }

    salirCard(event: Event) {
        event.preventDefault();
        this.confirmationService.confirm({
            key: 'confirm1',
            header: 'Confirmación',
            //target: event.target || new EventTarget,
            message: '¿Estás seguro Salir de la Oportunidad?',
            acceptLabel: 'Si',
            rejectLabel: 'No',
            //icon: 'pi pi-exclamation-triangle text-6xl',
            accept: () => {
                this.parent.sidebarVisible = false;
            }
        });
    }

    listarItemsTabla() {
        this.serviceOportunidad.obtenerItemsTabla(103).subscribe({
            next: (rpta: any) => {
                console.log('listarItemsTabla', rpta);
            this.lstTipoRol = rpta;
            },
            error: (err) => {
            console.info('error : ', err);
            this.serviceSharedApp.messageToast()
            },
            complete: () => {
            },
        });

        }

    // filterClientes(event: any) {
    //     let filtered: Cliente[] = [];
    //     let query = event.query;

    //     for (let i = 0; i < this.lstclientes.length; i++) {
    //         let assignee = this.lstclientes[i];
    //         if (
    //             assignee.razonsocial &&
    //             assignee.razonsocial.toLowerCase().indexOf(query.toLowerCase()) == 0
    //         ) {
    //             filtered.push(assignee);
    //         }
    //     }

    //     this.Clientes = filtered;
    // }

    gestionarTarea(data: Tasks)  {
        console.log('task...' ,data);
        this.verTareas.emit(data);
    }

    enviarCorreoAsignacion(){
        this.setSpinner(true);
        this.kanbanService.enviarCorreoAsignacion(this.formValue.id).subscribe({
            next: (rpta: any) => {
                this.setSpinner(false);
                console.log('oportunidadTraerUno', rpta);
            },
                error: (err) => {
                    this.setSpinner(false);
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

    gettipocambiodia(){        

      let fecha = new Date();
        const objeto = {
          anio: fecha.getFullYear(),
          mes: fecha.getMonth()+1,
          dia: fecha.getDate()
        }
    
        this.kanbanService.gettipocambiodia(objeto)
          .subscribe({
            next: (rpta:any) => {
                this.setSpinner(false);
                console.log('rpta gettipocambiodia', rpta);
                console.log('rpta valTipo', rpta.valTipo);
                this.formValue.tipocambio = rpta.valTipo;
            },
            error:(err)=>{
                this.setSpinner(false);
                this.serviceSharedApp.messageToast()
            },
            complete:() => {
              this.setSpinner(false);
            }
          });
    
      }

    
    crearRegistroTarea(){
        const desdeStr = this.utilitariosService.obtenerFechaActualFormat();
        console.log('desdeStr...', desdeStr);
        const inroorden = this.formValue.taskList.tasks.length + 1;
        this.newTask = { idtarea:0, sidtarea:'', text: 'nueva tarea...!', completed: false, fechafin: '',fechaini: '',horafin: '00:00',horaini: '00:00', nroorden:inroorden,  asignados: [ { idasignado: constantesLocalStorage.idusuario, name: constantesLocalStorage.nombreUsuario, image:constantesLocalStorage.imagen, idtarea:0 }] };
        this.formValue.taskList?.tasks.unshift(this.newTask);
        this.timeout = setTimeout(
                () => this.inputTitle.nativeElement.focus(),
                1
            );
        this.calculateProgress();
    }

     changeFecha(event: Date) {
        console.log('changeFecha event', event);
        this.verjustificacion = false;
    }

    listarAcciones(arg: number, event: Event) {
        this.codigoplan = arg;
        this.lstAccionfilter = this.lstAcciones.filter(accion => accion.codplan === this.codigoplan);
        event.preventDefault();
        switch (arg) {
            case 1:
                this.headerTitle = "Plan de Acción para Problema";
            break;
            case 2:
                this.headerTitle = "Plan de Acción para Persona";
            break;  
            case 3:
                this.headerTitle = "Plan de Acción para Proyecto";
            break;
            case 4:
                this.headerTitle = "Plan de Acción para Presupuesto";
            break;
            case 5:
                this.headerTitle = "Plan de Acción para Prioridad";
            break;  
            case 6:
                this.headerTitle = "Plan de Acción para Plazos";
            break;   
            case 7:
                this.headerTitle = "Plan de Acción para Proceso";
            break;      
            case 8:
                this.headerTitle = "Plan de Acción para Competencia";
            break; 
        }
        this.accionVisible = true;
    }

    agregarAccion(){        

        const desdeStr = this.utilitariosService.obtenerFechaActualFormat();        
        this.newPlan = { 
            idplan:0, 
            idoportunidad: Number(this.formValue.id),
            descripcion:'',
            fecha: desdeStr,
            codplan: this.codigoplan
         };
        //this.formValue.planes?.unshift(this.newPlan);
        this.lstAcciones.push(this.newPlan);
        this.lstAccionfilter = this.lstAcciones.filter(accion => accion.codplan === this.codigoplan);
        console.log('lstAcciones...', this.lstAcciones);
        console.log('lstAccionfilter...', this.lstAccionfilter);
    }

    editaraccion(data:any, index:number){
        console.log('editaraccion...', data, index);     
        for (let i = 0; i < this.lstAccionfilter.length; i++) {
            if (i == index) {

                this.lstAccionfilter[i].fecha = data.fecha.toString().length > 10 ? this.utilitariosService.obtenerFechaFormateadoDMA(data.fecha) : data.fecha;
                this.lstAccionfilter[i].descripcion = data.descripcion;
            }
        }
    }

    eliminaraccion(index:number){
        this.lstAccionfilter.splice(index, 1);
    }

    listaTipoProducto() {
        this.kanbanService.listarTipoProducto().subscribe({
            next: (rpta: any) => {
            //console.info('next : ', rpta);
            this.lstTipoProducto = rpta;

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
}

