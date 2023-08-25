import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) { }

  listaTareas(objeto:any) {
    const url = `${constantesApiWeb.listaTareas}`;
      return  this.http.post<any>(url, objeto)
  }
}
