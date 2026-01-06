import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';
import { I_RespuestaProceso } from '@interfaces';
import { map, tap } from 'rxjs';

@Injectable()
export class MarketingService {

    constructor(private http: HttpClient) {   }
   
    listaVinculados(codigo: any) {
        const url = `${constantesApiWeb.listavinculados}${codigo}`;
        return this.http.get<any>(url);
    }

    listaDatosLaboral(codigo: any) {
        const url = `${constantesApiWeb.listadatoslaborales}${codigo}`;
        return this.http.get<any>(url);
    }

    prcVinculado(objeto: any) {
        const url = `${constantesApiWeb.prcVinculado}`;
        return this.http.post<any>(url, objeto)
    }

    prcDatosLaborales(objeto: any) {
        const url = `${constantesApiWeb.prcDatosLaborales}`;
        return this.http.post<any>(url, objeto)
    }

    delVinculado(objeto: any) {
        const url = `${constantesApiWeb.delVinculado}`;
        return this.http.post<any>(url, objeto);
    }

    delDatosLaborales(objeto: any) {
        const url = `${constantesApiWeb.delDatosLaborales}`;
        return this.http.post<any>(url, objeto);
    }

    listaEstadoLab() {
        const url = `${constantesApiWeb.listaEstadoLab}`;
        return this.http.get<any>(url);
    }
    obtenerClientes(objeto:any) {
        const url = `${constantesApiWeb.ListaClientes}`;
        return this.http.post<any>(url, objeto);
    }

    ListaContactos(idcliente: any) {
        const url = `${constantesApiWeb.kanbanListaContactos}${idcliente}`;
        return this.http.get<any>(url)
    }

    obtenerMonedas() {
        const url = `${constantesApiWeb.kanbanListaMonedas}`;
        return this.http.get<any>(url);
    }

    obtenerUsuarios() {
        const url = `${constantesApiWeb.kanbanListaUsuarios}`;
        return this.http.get<any>(url);
    }

    listarUsuarios(objeto:any) {
        const url = `${constantesApiWeb.listarUsuario}`;
        return  this.http.post<any>(url, objeto)
    }

    prcFondosTrimestrales(objeto: any) {
        const url = `${constantesApiWeb.prcFondosTrimestrales}`;
        return this.http.post<any>(url, objeto)
    }

    listarFondosTrimestrales(objeto: any) {
        const url = `${constantesApiWeb.listarFondosTrimestrales}`;
        return this.http.post<any>(url, objeto)
    }

    prcEventos(objeto: any) {
        const url = `${constantesApiWeb.prcEventos}`;
        return this.http.post<any>(url, objeto)
    }

    kanbanEventoList(objeto:any) {
        const url = `${constantesApiWeb.listEventos}`;
          return  this.http.post<any>(url, objeto)
        //   .pipe(
        //     tap((data: any) => {
        //         console.log("kanbanList 00 : ", data);
        //         this.updateLists(data.listas);
        //       }),
        //     );
    }

    procesarTrxEvento(objeto:any) {
        const url = `${constantesApiWeb.procesarTrxEvento}`;
            return  this.http.post<any>(url, objeto)
    }

    newProyecto(objeto:any) {
        const url = `${constantesApiWeb.newProyecto}`;
        return  this.http.post<any>(url, objeto)
    }

    obtenerToken() {
        const url = `${constantesApiWeb.obtenerToken}`;
        return this.http.get<any>(url);
    }

    enviarCorreo() {
        const url = `${constantesApiWeb.enviarCorreo}`;
        return this.http.get<any>(url);
    }

    listarGastos(objeto: any) {
        const url = `${constantesApiWeb.listarGastos}`;
        return this.http.post<any>(url, objeto)
    }

    listarItemsTabla(codigo: any) {
        const url = `${constantesApiWeb.lstItemsTabla}${codigo}`;
        return this.http.get<any>(url)
    }

    listarTrasacciones(codigo: any) {
        const url = `${constantesApiWeb.listarTrasacciones}${codigo}`;
        return this.http.get<any>(url)
    }

    gastoTraeruno(codigo:any) {
        const url = `${constantesApiWeb.gastosTraeruno}${codigo}`;
            return  this.http.get<any>(url)
    }

    gastoprc(objeto:any) {
        const url = `${constantesApiWeb.prcGastos}`;
        return  this.http.post<any>(url, objeto)
    }

    exportarexcelgastos(data: any) {
        const url = `${constantesApiWeb.exportarexcelgastos}`;
        return this.http
            .post<Blob>(url, data, { responseType: 'blob' as 'json' })
            .pipe(
            map((resp: Blob) => resp));
    }

    pdfDocumentoEvento(objeto:any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
        });

            const url = `${constantesApiWeb.pdfDocumentoEvento}`;
            return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
        })
    }

    listarPlanContable() {
        const url = `${constantesApiWeb.listarPlanContable}`;
        return this.http.get<any>(url)
    }

    listarCentroCosto() {
        const url = `${constantesApiWeb.listarCentroCosto}`;
        return this.http.get<any>(url)
    }
    
    obtenerConfirmados(idEvento:any) {
        const url = `${constantesApiWeb.obtenerConfirmados}${idEvento}`;
        return this.http.get<any>(url);
    }

    exportarExcelEvento(data: any) {
        const url = `${constantesApiWeb.exportarexcelevento}`;
        return this.http
            .post<Blob>(url, data, { responseType: 'blob' as 'json' })
            .pipe(
            map((resp: Blob) => resp));
    }

    ConfirmadoseventoAsiste(objeto:any) {
        const url = `${constantesApiWeb.ConfirmadoseventoAsiste}`;
        return  this.http.post<any>(url, objeto)
    }

      descargarInformeEmpleado(objeto:any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
          });

          const url = `${constantesApiWeb.descargarInformeEmpleado}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }

    ordenDocumentoprc(objeto:any) {
        const url = `${constantesApiWeb.ordendocumentoprc}`;
            return  this.http.post<any>(url, objeto)
    }

    ordenCompraListGasto(objeto:any) {
        const url = `${constantesApiWeb.ordenCompralistGasto}`;
            return  this.http.post<any>(url, objeto)
    }

     ordenCompraUpdEstado(objeto:any) {
        const url = `${constantesApiWeb.ordendocumentoupd}`;
            return  this.http.post<any>(url, objeto)
    }

    obtenerItemsTabla(id:number) {
        const url = `${constantesApiWeb.lstItemsTabla}${id}`;
        return this.http.get<any>(url);
    }

    descargarInformeEvento(objeto:any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
          });

          const url = `${constantesApiWeb.descargarInformeEvento}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }

      asientoPrc(objeto: any) {
        const url = `${constantesApiWeb.asientoPrc}`;
        return this.http.post<any>(url, objeto)
    }

     listarCategoriasDoc(codigo: any) {
        const url = `${constantesApiWeb.lstCategoriasDoc}${codigo}`;
        return this.http.get<any>(url)
    }

     ordenCompraTraeruno(objeto:any) {
        const url = `${constantesApiWeb.ordenCompraTraeruno}`;
            return  this.http.post<any>(url, objeto)
    }

    buscarporRUC(objeto:any) {
        const url = `${constantesApiWeb.buscarporRUC}`;
            return  this.http.post<any>(url, objeto)
    }

    gettipocambiodia(objeto:any) {
        const url = `${constantesApiWeb.gettipocambiodia}`;
            return  this.http.post<any>(url, objeto)
    }

    listarItemsTablaSunat(codigo: any) {
        const url = `${constantesApiWeb.listaritemTablaSunat}${codigo}`;
        return this.http.get<any>(url)
    }

    obtenerTipoDocumento(idtabla: number) {
        const url = `${constantesApiWeb.listaTipoDocumento}${idtabla}`;
        return this.http.get<any>(url);
    }

     listaPersonaLinea(codigo: any) {
        const url = `${constantesApiWeb.personacuentalist}${codigo}`;
        return this.http.get<any>(url);
    }

    listarBanco() {
        const url = `${constantesApiWeb.listarBanco}`;
        return this.http.get<any>(url)
    }

     altaContacto(objeto: any) {
        const url = `${constantesApiWeb.PrcContactos}`;
        return this.http.post<any>(url, objeto)
    }
    
    obtenerUsuario(codigo:number) {
        const url = `${constantesApiWeb.obtenerUsuario}/${codigo}`;
        return this.http.get<any>(url);
      }

      prcClientes(objeto: any) {
        const url = `${constantesApiWeb.prcClientes}`;
        return this.http.post<any>(url, objeto)
    }

    ListarAdjuntoProc(objeto: any) {
        const url = `${constantesApiWeb.listarAdjuntoProc}`;
        return this.http.post<any>(url, objeto);
    }

     eliminarArchivo(objeto: any) {
        const url = `${constantesApiWeb.eliminaradjunto}`;
        return this.http.post<I_RespuestaProceso>(url, objeto);
    }

    downloadArchivo(objeto: any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
          });

          const url = `${constantesApiWeb.descargaradjunto}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }

    subirArchivo(objeto: any) {
        const url = `${constantesApiWeb.uploadfile}`;
        return this.http.post<any>(url, objeto);
    }

    editarArchivo(objeto: any) {
        const url = `${constantesApiWeb.editarAdjunto}`;
        return this.http.post<any>(url, objeto);
    }

}