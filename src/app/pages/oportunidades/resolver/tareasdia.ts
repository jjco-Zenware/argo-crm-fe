import { Injectable } from "@angular/core";
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";
import { Observable } from "rxjs";
import { DashboardService } from "../dashboard/dashboard.service";
import { constantesLocalStorage } from "@constantes";

@Injectable({
    providedIn: 'root',
  })
  export class ResolveTareasDias implements Resolve<any> {
    constructor(private serviceDashboard: DashboardService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any>|Promise<any>|any {
      const objeto = {
        idusuario: constantesLocalStorage.idusuario
      }
      return this.serviceDashboard.listaTareasDia(objeto)
    }
  }
