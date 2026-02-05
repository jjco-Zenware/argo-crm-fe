import { HttpClient, HttpHeaders } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';
import { globalVariable } from '@constantes';
import { DialogConfig, I_RespuestaProceso, KanbanCard } from '@interfaces';
import { BehaviorSubject, Subject, tap } from 'rxjs';

@Injectable()
export class OportunidadService {

    dialogConfig: DialogConfig = {
        visible: false,
        header: '',
        newTask: false
    };

    cards: KanbanCard[] = [];

    $emitter = new EventEmitter();

    private cardSource = new BehaviorSubject<KanbanCard[]>(this.cards);

    private selectedCard = new Subject<KanbanCard>();

    private dialogSource = new BehaviorSubject<DialogConfig>(this.dialogConfig);

    cardSource$ = this.cardSource.asObservable();

    selectedTask$ = this.selectedCard.asObservable();

    dialogSource$ = this.dialogSource.asObservable();

    constructor(private http: HttpClient) {
        //   this.http.get<any>('assets/demo/data/tasks.json')
        //   .toPromise()
        //   .then(res => res.data as Task[])
        //   .then(data => {
        //       this.tasks = data;
        //       this.taskSource.next(data);
        //   });
    }

    OportunidadesLista(objeto:any) {
        const url = `${constantesApiWeb.kanbanOportunidadListar}`;
          return  this.http
          .post<KanbanCard>(url, objeto)
          .pipe(
            tap((data: any) => {
                //console.log("kanbanOportunidadListar rpta : ", data);
                //console.log("kanbanList : ", data.listas);
                this.cards = data;
                this.cardSource.next(data);
              }),
            );
    }

    onTaskSelect(card: KanbanCard) {
        this.selectedCard.next(card);
    }

    showDialog(header: string, newTask: boolean) {
        this.dialogConfig = {
            visible: true,
            header: header,
            newTask: newTask
        };

        this.dialogSource.next(this.dialogConfig);
    }

    closeDialog() {
        this.dialogConfig = {
            visible: false
        }

        this.dialogSource.next(this.dialogConfig);
    }

    procesarTrx(objeto:any) {
        const url = `${constantesApiWeb.procesarTrx}`;
            return  this.http.post<any>(url, objeto)
    }

    procesarTrxKanban(objeto:any) {
        const url = `${constantesApiWeb.procesarTrxKanban}`;
            return  this.http.post<any>(url, objeto)
    }

    obtenerMonedas() {
        const url = `${constantesApiWeb.kanbanListaMonedas}`;
        return this.http.get<any>(url);
    }

    procesarCotizacion(objeto:any) {
        const url = `${constantesApiWeb.prcCotizacion}`;
            return  this.http.post<any>(url, objeto)
    }

    listarCotizaciones(idOportunidad:string) {
        const url = `${constantesApiWeb.lstCotizacion}${idOportunidad}`;
        return this.http.get<any>(url);
    }

    obtenerMarcas() {
        const url = `${constantesApiWeb.lstMarca}`;
        return this.http.get<any>(url);
    }

    obtenerTipoProducto() {
        const url = `${constantesApiWeb.lstProducto}`;
        return this.http.get<any>(url);
    }

    listarCasoNegocio(objeto: any) {
        const url = `${constantesApiWeb.listarCasoNegocio}`;
        return this.http.post<any>(url, objeto);
    }

    listarArchivos(idOportunidad:string) {
        const url = `${constantesApiWeb.listaArchivos}${idOportunidad}`;
        return this.http.get<any>(url);
    }

    subirArchivo(objeto: any) {
        console.log('subirArchivo...',objeto);
        const url = `${constantesApiWeb.uploadfile}`;
        return this.http.post<any>(url, objeto);
    }

    procesarQuoteItem(objeto:any) {
        const url = `${constantesApiWeb.procesarQuoteItem}`;
            return  this.http.post<any>(url, objeto)
    }

    eliminarArchivo(objeto: any) {
        const url = `${constantesApiWeb.eliminaradjunto}`;
        return this.http.post<I_RespuestaProceso>(url, objeto);
    }

    downloadArchivo(objeto: any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
            //Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          });

          const url = `${constantesApiWeb.descargaradjunto}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }

    obtenerTipoDocumento(idtabla: number) {
        const url = `${constantesApiWeb.listaTipoDocumento}${idtabla}`;
        return this.http.get<any>(url);
    }

    editarArchivo(objeto: any) {
        const url = `${constantesApiWeb.editarAdjunto}`;
        return this.http.post<any>(url, objeto);
    }

    ListarAdjuntoProc(objeto: any) {
        const url = `${constantesApiWeb.listarAdjuntoProc}`;
        return this.http.post<any>(url, objeto);
    }

    obtenerMontoOportunidad(idOportunidad:string) {
        const url = `${constantesApiWeb.obtenerMonto}${idOportunidad}`;
        return this.http.get<any>(url);
    }

    procesarMarca(objeto:any) {
        const url = `${constantesApiWeb.prcMarca}`;
        console.log('procesarMarca...', url);
        console.log('objeto...', objeto);
            return  this.http.post<any>(url, objeto)
    }

    listarCotizacionUno(idcotiza:number) {
        const url = `${constantesApiWeb.lstCotizacionUno}${idcotiza}`;
        return this.http.get<any>(url);
    }

    emitirEvento(dato:any) {
        console.log('emitirEvento...', dato);

        globalVariable.codigoId =  dato;
        this.$emitter.emit(dato);
    }

    obtenerDataDasboard(objeto:any) {
        const url = `${constantesApiWeb.obtenerDataDasboard}`;
        return  this.http.post<any>(url, objeto)
    }

    obtenerItemsTabla(id:number) {
        const url = `${constantesApiWeb.lstItemsTabla}${id}`;
        return this.http.get<any>(url);
    }

    newProyecto(objeto:any) {
        const url = `${constantesApiWeb.newProyecto}`;
        return  this.http.post<any>(url, objeto)
    }

    descargarExcel(archivo: any, nombreArchivo: string) {
        const mediaType =
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        const blob = new Blob([archivo], {
          type: mediaType,
        });
        const fileName = nombreArchivo;
    
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.target = '_blank';
        a.click();
    
        setTimeout(() => {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }, 100);
      }

      exportarexcelOportunidades(objeto:any) {
        const url = `${constantesApiWeb.exportarexcelOportunidades}`;
        return  this.http.post<any>(url, objeto)
    }

    oportunidadesporEstado(objeto:any) {
        const url = `${constantesApiWeb.oportunidadesporEstado}`;
        return  this.http.post<any>(url, objeto)
    }

    oportunidadesProyectadas(objeto:any) {
        const url = `${constantesApiWeb.oportunidadesProyectadas}`;
        return  this.http.post<any>(url, objeto)
    }

     prcDocumentoDet(objeto:any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
          });

          const url = `${constantesApiWeb.prcReporteGer}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }

    prcDocumentoDetGen(objeto:any) {
        const headers = new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
          });

          const url = `${constantesApiWeb.prcReporteGerGen}`;
          return this.http.post(url,objeto, {
            headers: headers,
            observe: 'response',
            responseType: 'blob'
          })
    }
}
