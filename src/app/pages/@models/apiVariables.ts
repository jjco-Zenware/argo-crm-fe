import { environment } from "src/environments/environment";

const webApi = environment.webAPI;

const controllerLogin: string = webApi+'Login';
const controllerCRM: string = webApi+'Crm';

export const constantesApiWeb = {
    validausuario: controllerLogin + '/validausuario',
    kanbanList: controllerCRM + '/kanban4',
    kanbanCard: controllerCRM + '/oportunidadprc',
    kanbanCardLista: controllerCRM + '/oportunidadlistaprc',
    kanbanCardDelete: controllerCRM + '/oportunidaddel',

    kanbanListaClientes: controllerCRM + '/personalist/',
    kanbanListaMonedas: controllerCRM + '/monedalist',

    kanbanListaUsuarios: controllerCRM + '/usuariolist',
    kanbanListaContactos: controllerCRM + '/contactolist',

    kanbanOportunidadUno: controllerCRM + '/oportunidadtraeruno/',
    kanbanOportunidadListar: controllerCRM + '/oportunidadlist',

    listaTareas: controllerCRM + '/dashboardtareaslist',
    getDataFunnel: controllerCRM + '/oportunidadfunnnel1/',

    Listakanban: controllerCRM + '/listakan',
    ListakanbanEdit: controllerCRM + '/listakanbanprc',
    TraerUnokanban: controllerCRM + '/listakanbantraeruno/',
}
