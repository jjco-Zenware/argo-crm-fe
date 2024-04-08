import { Injectable } from '@angular/core';
//import { globalVariable } from '@constantes';
import { I_rptaDataLogin } from '@interfaces';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  setearLocalStorage(respuestaData: I_rptaDataLogin) {
    console.log('setearLocalStorage', respuestaData );

    // globalVariable.idPerfil =  respuestaData.idperfil;
    // globalVariable.nomPerfil =  respuestaData.nomperfil;
    localStorage.setItem('ZENWARE_OPOR', JSON.stringify(respuestaData));
  }

  limpiar() {
    localStorage.removeItem('ZENWARE_OPOR');
  }

  obtenerDataGeneral():I_rptaDataLogin{
    const ZW:any = JSON.parse(localStorage.getItem('ZENWARE_OPOR')!);
    return ZW;
  }

  obtenerUsuario(): string {
    return this.obtenerDataGeneral().nombreUsuario??'';
    //return 'ZenWare';
  }

  obtenerLogin(): string {
    //return this.obtenerDataGeneral().login??'';
    return 'ZenWare';
  }

  obtenerToken():string {
    return this.obtenerDataGeneral().token??'';
  }

  estaLogueado():boolean {
    let nombUser: string = this.obtenerUsuario();
    let _tokUser: string = this.obtenerToken();
    return (nombUser != null && nombUser.length > 0 && _tokUser != null && _tokUser.length > 5) ? true : false;
  }

}
