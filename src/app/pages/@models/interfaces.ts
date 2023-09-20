export interface I_loginUsuario {
    nombreUsuario: string;
    clave: string;
}

export interface I_respuestaLogin {
    estado: boolean;
    mensaje: string;
    respuestaData: I_rptaDataLogin;
}

export interface I_rptaDataLogin {
    nombreUsuario: string;
    token: string;
    login: string;
}

export interface I_respuestaGeneral {
    estado: boolean;
    mensaje: string;
    respuestaData: any;
}

export interface Country {
    name?: string;
    code?: string;
}

export interface Representative {
    name?: string;
    image?: string;
}

export interface Customer {
    id?: number;
    name?: string;
    country?: Country;
    company?: string;
    date?: string;
    status?: string;
    activity?: number;
    representative?: Representative;
}

export interface KanbanCard {
    id: string;
    title?: string;
    description?: string;
    startDate?: string;
    dueDate?: string;
    completed?: boolean;
    progress?: number;
    idcliente?:number;
    assignees?: Assignees[];
    comments?: Comments[];
    contactos?: Contacto[];
    priority?: object;
    attachments?: number;
    taskList: TaskList;
    monto?: number;
    idlista?: number;
    razonsocial?: string;
    simbmoneda?: string;
    idmoneda?:number;
    nroasignados?: number;
    nrocontactos?: number;
    nrotareas?: number;
    nroadjuntos?: number;
    nomlista?: string;
}

export interface KanbanList {
    //listId: number;
    listId: string;
    title?: string;
    cards: KanbanCard[];
    nroorden: number;
    indvig: boolean;
}

export interface Comments {
    idcomentario: number;
    name: string;
    image?: string;
    text: string;
}

export interface ListName {
    listId?: string;
    title: string;
    card: KanbanCard[];
}

export interface TaskList {
    id?: string;
    title: string;
    tasks: Tasks[];
}

export interface Tasks {
    idtarea: number;
    text: string;
    completed: boolean;
    fechafin: string;
}

export interface Assignees {
    idasignado: number;
    name: string;
    image: string;
}

export interface Member {
    id?: number;
    name?: string;
    image?: string;
}

export interface DialogConfig {
    visible: boolean;
    header?: string;
    newTask?: boolean;
}

export interface Priority {
    color?: string;
    title?: string;
}

export interface Contacto {
    idcontacto: number;
    idcliente: number;
    nombrecontacto?: string;
    cargo?: string;
    email?: string;
    telefono?: string;
    image?: string;
}

export interface Cliente {
    idcliente: number;
    razonsocial?: string;
}

export interface Moneda {
    idmoneda: number;
    desmoneda?: string;
    simbmoneda?: string;
}

