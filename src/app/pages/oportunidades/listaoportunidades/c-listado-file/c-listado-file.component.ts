import { Component, OnDestroy, OnInit } from '@angular/core';
import { SharedAppService } from '@sharedAppService';
import { DynamicDialogRef, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { Subscription } from 'rxjs';
import { OportunidadService } from '../service/oportunidad.service';
import { respuestaProceso } from '@constantes';
import { I_RespuestaProceso } from '@interfaces';
import { FormControl } from '@angular/forms';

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
  descripcion: FormControl = new FormControl({ value: null, disabled: false });
  disabUpload:boolean = true;

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig,
    private serviceSharedApp: SharedAppService,
    private serviceOportunidad: OportunidadService
  ) { }

  ngOnInit(): void {
    this.data = this.config.data;
    this.getListaArchivos();
    this.getValueDescrip();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  getListaArchivos() {
    const $listarArchivos = this.serviceOportunidad.listarArchivos(this.data.codigoOportunidad)
      .subscribe({
        next: (rpta: any) => {
          let dataTmp: any[] = [];

          rpta.forEach((item: any) => {
            const { nombre, extension } = this.separarNombreYExtension(item.nomasset.trim());
            console.log('Nombre del archivo:', nombre);

            const tipoArchivoLowerCase = extension.toLowerCase();
            const extensiones = this.extensionesPorTipo[tipoArchivoLowerCase];
            console.log("Extensiones : ", extensiones);
  
            dataTmp.push({
              ...item,
              nombreFile: nombre,
              extensionFile: this.asignarIconArchivo(extension),
              colorExtFile: this.colorIconArchivo(extension)
            });
          });
  
          this.listadoArchivos = dataTmp;
          console.log("listadoArchivos : ", this.listadoArchivos);
        },
        error: (err) => {
          //this.setSpinner(false);
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
    this.$listSubcription.push($listarArchivos)
  }

  async deleteArchivo(idmovasset: number) {
    const rpta = await this.serviceSharedApp.confirmDialog({message: '¿Desea Eliminar Adjunto?'});

    if (!rpta) return;

    const $eliminarArchivo = this.serviceOportunidad.eliminarArchivo({idmovasset})
      .subscribe({
        next: (rpta: I_RespuestaProceso) => {
          console.log("eliminar archivo : ", rpta);
          this.serviceSharedApp.messageToast({
            severity:rpta.procesoSwitch ==respuestaProceso.ConExito?'success':'info', 
            summary:rpta.procesoSwitch ==respuestaProceso.ConExito?'Exito':'Aviso', 
            detail: rpta.mensaje
          })
          this.getListaArchivos();
        },
        error: (err) => {
          //this.setSpinner(false);
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
    this.$listSubcription.push($eliminarArchivo)
  }

  async download(data: any) {    
    const rpta = await this.serviceSharedApp.confirmDialog({message: '¿Desea Descargar Adjunto?'});

    if (!rpta) return;

    const objeto = {
      //idmovasset: data.idmovasset,
      idoportunidad: data.idoportunidad,
      urlasset: data.urlasset
    }
    const $downloadArchivo = this.serviceOportunidad.downloadArchivo(objeto)
      .subscribe({
        next: (rpta: any) => {
          console.log("download archivo : ", rpta);

          const mediaType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
          const blob = new Blob([rpta.body], { type: mediaType });
          const filename = data.nomasset;

          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.target = '_blank';
          a.click();

          setTimeout(() => {
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
          }, 100);
        },
        error: (err) => {
          //this.setSpinner(false);
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
    this.$listSubcription.push($downloadArchivo)
  }

  async onUpload(event: any, fubauto: any) {    
    if(this.descripcion.value == null){
      this.serviceSharedApp.messageToast({
        severity: 'info',
        summary:'Aviso',
        detail: 'Ingrese Descripción'
      })
      return;
    }

    const rpta = await this.serviceSharedApp.confirmDialog({});

    if (!rpta) return;

    const formData = new FormData();
    const fechaActual = new Date();

    const dia = fechaActual.getDate().toString().padStart(2, '0');
    const mes = (fechaActual.getMonth() + 1).toString().padStart(2, '0');
    const año = fechaActual.getFullYear();
    const fechaFormateada = `${año}/${mes}/${dia}`;

    event.files.forEach((file: any) => {
      formData.append('idasset', '0');
      formData.append('file', file);
      formData.append('nomasset', file.name);
      formData.append('idoportunidad', this.data.codigoOportunidad.toString());
      formData.append('codtipodoc', 'null');
      formData.append('nrodoc', '');
      formData.append('fechadoc', fechaFormateada);
      formData.append('idusuario', '0');
      formData.append('descripcion', this.descripcion.value)
    });
    fubauto.clear();

    this.serviceOportunidad.subirArchivo(formData)
      .subscribe({
        next: (rpta: any) => {
          this.descripcion.setValue(null);
          this.getListaArchivos();
        },
        error: (err) => {
          this.serviceSharedApp.messageToast();
        },
        complete: () => { }
      });
  }

  separarNombreYExtension(nombreArchivo: string): { nombre: string, extension: string } {
    const lastDotIndex = nombreArchivo.lastIndexOf('.');
    const nombre = lastDotIndex !== -1 ? nombreArchivo.substring(0, lastDotIndex) : nombreArchivo;
    const extension = lastDotIndex !== -1 ? nombreArchivo.substring(lastDotIndex + 1).toLowerCase() : '';
    return { nombre, extension };
  }

  iconosArchivo: { [key: string]: string } = {
    'pdf': 'pi-file-pdf',
    'excel': 'pi-file-excel',
    'image': 'pi-image',
    'word': 'pi-file-word',
    'archive': 'pi-server',
    'question': 'pi-question'
  };

  colorIconExtension: { [key: string]: string } = {
    'pdf': '#D32F2F',
    'excel': '#217346',
    'image': '#4CAF50',
    'word': '#2B579A',
    'archive': '#757575',
    'question': '#FFC107'
  };

  extensionesPorTipo: { [key: string]: string[] } = {
    'pdf': ['pdf'],
    'excel': ['xls', 'xlsx', 'xlsm', 'xlsb', 'csv'],
    'image': ['png', 'jpg', 'jpeg', 'gif', 'bmp', 'tiff', 'webp'],
    'word': ['doc', 'docx', 'rtf'],
    'archive': ['zip', 'rar', '7z', 'tar']
  };

  asignarIconArchivo(extension: string): string {
    const tipoArchivo = Object.keys(this.extensionesPorTipo).find(
      tipo => this.extensionesPorTipo[tipo].includes(extension)
    );
  
    if (tipoArchivo) {
      return this.iconosArchivo[tipoArchivo] || '';
    }
  
    return this.iconosArchivo['question'] || '';
  }

  colorIconArchivo(extension: string): string {
    const tipoArchivo = Object.keys(this.extensionesPorTipo).find(
      tipo => this.extensionesPorTipo[tipo].includes(extension)
    );
  
    if (tipoArchivo) {
      return this.colorIconExtension[tipoArchivo] || '';
    }

    return this.colorIconExtension['question'] || '';
  }

  getValueDescrip(){
    this.descripcion.valueChanges.subscribe(value => {
      if (value.length > 4){
        this.disabUpload = false;
      }
    });
  }

}