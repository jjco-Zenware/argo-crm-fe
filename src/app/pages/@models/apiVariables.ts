import { environment } from "src/environments/environment";

const webApi = environment.webAPI;

const controllerLogin: string = webApi+'Login';
const controllerCRM: string = webApi+'Crm';

export const constantesApiWeb = {
    validausuario: controllerLogin + '/validausuario',
    kanbanList: controllerCRM + '/kanbanlista',
    kanbanCard: controllerCRM + '/oportunidadprc',
    kanbanCardLista: controllerCRM + '/oportunidadlistaprc',

    kanbanListaClientes: controllerCRM + '/personalist/',
    kanbanListaMonedas: controllerCRM + '/monedalist',

    listaTareas: controllerCRM + '/dashboardtareaslist',
    getDataFunnel: controllerCRM + '/oportunidadfunnnel1/',
}
