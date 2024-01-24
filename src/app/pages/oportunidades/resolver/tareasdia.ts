import { Injectable } from "@angular/core";
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { Observable } from "rxjs";
import { DashboardService } from "../dashboard/dashboard.service";
import { constantesLocalStorage } from "@constantes";
import { UtilitariosService } from "src/app/services/utilitarios.service";

@Injectable({
    providedIn: 'root',
  })
  export class ResolveTareasDias implements Resolve<any> {
    constructor(private serviceDashboard: DashboardService,private utilitariosService: UtilitariosService,) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any>|Promise<any>|any {

        let fechaIniMes = this.utilitariosService.obtenerFechaInicioMes();
    let fechaFinMes = this.utilitariosService.obtenerFechaFinMes();

      const objeto = {
        idusuario: constantesLocalStorage.idusuario,
        fechaini: fechaIniMes,
        fechafin: fechaFinMes
      }
      return this.serviceDashboard.listaTareasDia(objeto)
    }
  }
