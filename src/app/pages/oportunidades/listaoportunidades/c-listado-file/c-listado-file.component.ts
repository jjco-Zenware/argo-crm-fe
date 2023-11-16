import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { OportunidadService } from '../service/oportunidad.service';
import { constantesLocalStorage } from '@constantes';

@Component({
  selector: 'app-c-listado-file',
  templateUrl: './c-listado-file.component.html',
  styleUrls: ['./c-listado-file.component.scss']
})
export class CListadoFileComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  data: any;
  listadoArchivos: any[] = [];
  files: any = [];

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private serviceSharedApp: SharedAppService,
    private serviceOportunidad: OportunidadService
  ) { }

  ngOnInit(): void {
    this.data = this.config.data;
    this.getListaArchivos();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  getListaArchivos() {
    //this.setSpinner(true);
    //this.mensajeSpinner = mensajesSpinner.msjRecuperaLista
    const $listarArchivos = this.serviceOportunidad.listarArchivos(this.data.codigoOportunidad)
      .subscribe({
        next: (rpta: any) => {
          //this.listadoArchivos = [...rpta]
          let dataTmp: any[] = [];
          rpta.forEach((item: any) => {
            const { nombre, extension } = this.separarNombreYExtension(item.nomasset);
            console.log('Nombre del archivo:', nombre);
            console.log('Extensión del archivo:', extension);
            dataTmp.push({
              ...item,
              nombreFile: nombre,
              extensionFile: this.asignarIconArchivo(extension)
            })
            this.listadoArchivos = [...dataTmp]
          });
          console.log("listadoArchivos : ", this.listadoArchivos);

          //this.setSpinner(false);
        },
        error: (err) => {
          //this.setSpinner(false);
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
    this.$listSubcription.push($listarArchivos)
  }

  delete(idOportunidad: number) {

  }

  download(data: any) {

  }

  async onUpload(event: any, fubauto: any) {

    const rpta = await this.serviceSharedApp.confirmDialog({});

    if (!rpta) return;

    const formData = new FormData();
    const fechaActual = new Date();

    const dia = fechaActual.getDate().toString().padStart(2, '0');
    const mes = (fechaActual.getMonth() + 1).toString().padStart(2, '0');
    const año = fechaActual.getFullYear();
    const fechaFormateada = `${año}/${mes}/${dia}`;

    event.files.forEach((file: any) => {
      console.log("onUpload : ", file);


      formData.append('idasset', '0');
      formData.append('file', file);
      formData.append('nomasset', file.name);
      formData.append('idoportunidad', this.data.codigoOportunidad.toString());
      formData.append('codtipodoc', 'null');
      formData.append('nrodoc', '');
      formData.append('fechadoc', fechaFormateada);
      formData.append('idusuario', '0');


      /*this.listaArchivos.push({
        file: file,
        edita: true,
        observaciones: '',
        descargar: false,
        usuario: constantesLocalStorage.login,
        fechaCarga: this.utilitariosService.obtenerFechaActual(),
        flgCargo: 0,
      });*/
    });
    fubauto.clear();

    this.serviceOportunidad.subirArchivo(formData)
      .subscribe({
        next: (rpta: any) => {
          console.log("subirArchivo : ", rpta);
          this.getListaArchivos();
          /*this.setSpinner(false);
          const severity = rpta.procesoSwitch === respuestaProceso.ConExito ? 'success' : 'info';
          const summary = rpta.procesoSwitch === respuestaProceso.ConExito ? 'Exito!' : 'Aviso!';
          this.serviceSharedApp.messageToast({ severity, summary, detail: rpta.mensaje });
          this.getUsuarioPerfiles();*/
        },
        error: (err) => {
          //this.setSpinner(false);
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
  }

  separarNombreYExtension(nombreArchivo: string): { nombre: string, extension: string } {
    const partes = nombreArchivo.split('.');
    const extension = partes.length > 1 ? partes.pop()! : ''; // Si hay al menos un punto, extraer la última parte, de lo contrario, establecer una cadena vacía
    const nombre = partes.join('.'); // Unir las partes restantes como el nombre
    return { nombre, extension };
  }

  iconosArchivo: { [key: string]: string } = {
    'pdf': 'pi-file-pdf',
    'excel': 'pi-file-excel',
    'image': 'pi-image',
    'word': 'pi-file-word',
    'archive': 'pi-server'
  };

  extensionesPorTipo: { [key: string]: string[] } = {
    'pdf': ['pdf'],
    'excel': ['xls', 'xlsx', 'xlsm', 'xlsb', 'csv'],
    'image': ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'tiff', 'webp'],
    'word': ['doc', 'docx', 'rtf'],
    'archive': ['zip', 'rar', '7z', 'tar']
  };

  asignarIconArchivo(tipoArchivo: string) {
    const tipoArchivoLowerCase = tipoArchivo.toLowerCase();
    const extensiones = this.extensionesPorTipo[tipoArchivoLowerCase];
    
    console.log("Tipo de archivo: ", tipoArchivoLowerCase);
    console.log("Extensiones: ", extensiones);
  
    if (extensiones) {
      const icono = extensiones.reduce((icono, ext) => icono || this.iconosArchivo[ext] || '', '');
      console.log("Icono encontrado: ", icono);
      return icono;
    }
  
    const iconoDefault = this.iconosArchivo[tipoArchivoLowerCase] || ''; 
    console.log("Icono por defecto: ", iconoDefault);
    return iconoDefault;
  }
  
  

}
