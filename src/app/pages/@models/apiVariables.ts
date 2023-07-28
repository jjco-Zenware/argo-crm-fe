import { environment } from "src/environments/environment";

const webApi = environment.webAPI;

const controllerCRM: string = webApi+'Crm';

export const constantesApiWeb = {
    kanbanList: controllerCRM + '/Kanban',
}