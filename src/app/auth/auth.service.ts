import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { constantesApiWeb } from '@apiVariables';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor( private http : HttpClient) { }

  validausuario(objeto:any) {
    const url = `${constantesApiWeb.validausuario}`;
    return  this.http.post<any>(url, objeto);      
  }
}
