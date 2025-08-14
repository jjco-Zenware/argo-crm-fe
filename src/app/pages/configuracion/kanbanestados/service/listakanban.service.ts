import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';

@Injectable()
export class ListaKanbanService {

    constructor(private http: HttpClient) { }

    ListaKanban() {
        const url = `${constantesApiWeb.Listakanban}`;
        return this.http.get<any>(url)
    }

    updateKanban(objeto: any) {
        const url = `${constantesApiWeb.ListakanbanEdit}`;
        console.log("updateKanban : ", url);
        return this.http.post<any>(url, objeto)
    }

    TraerUnokanban(idlistakanban: any) {
        const url = `${constantesApiWeb.TraerUnokanban}${idlistakanban}`;
        return this.http.get<any>(url)
    }

     ListarNotificacion(codigo:number) {
        const url = `${constantesApiWeb.ListarNotificacion}${codigo}`;
        return  this.http.get<any>(url)
    }
}
