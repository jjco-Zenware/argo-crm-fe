import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';

@Injectable()
export class MantenimientoService {

    constructor(private http: HttpClient) {  }

    ListaContactos(idcliente: any) {
        const url = `${constantesApiWeb.kanbanListaContactos}${idcliente}`;
        return this.http.get<any>(url)
    }

    updateContacto(objeto: any) {
        const url = `${constantesApiWeb.PrcContactos}`;
        console.log("updateContacto : ", url);
        return this.http.post<any>(url, objeto)
    }

    TraerUnokanban(idlistakanban: any) {
        const url = `${constantesApiWeb.TraerUnokanban}${idlistakanban}`;
        return this.http.get<any>(url)
    }

    obtenerClientes(tipoRol:string) {
        const url = `${constantesApiWeb.kanbanListaClientes}${tipoRol}`;
        return this.http.get<any>(url);
    }

    vigenciaContacto(objeto: any) {
        const url = `${constantesApiWeb.vigenciaContactos}`;
        console.log("deleteContacto : ", url);
        return this.http.post<any>(url, objeto)
    }

    ListaClientes(objeto: any) {
        const url = `${constantesApiWeb.ListaClientes}`;
        return this.http.post<any>(url, objeto)
    }

    prcClientes(objeto: any) {
        console.log("prcClientes : ", objeto);
        const url = `${constantesApiWeb.prcClientes}`;
        return this.http.post<any>(url, objeto)
    }

    ListaPreventas() {
        const url = `${constantesApiWeb.kanbanListaPreVenta}`;
        return this.http.get<any>(url);
    }
}
