import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'formatoFecha'
})
export class FormatoFechaPipe implements PipeTransform {
  transform(fecha: string | null): string {
    if (!fecha) {
      return '';
    }

    const partesFecha = fecha.split('/');
    if (partesFecha.length !== 3) {
      return '';
    }

    const fechaObj = new Date(
      parseInt(partesFecha[2], 10),
      parseInt(partesFecha[1], 10) - 1,
      parseInt(partesFecha[0], 10)
    );

    if (isNaN(fechaObj.getTime())) {
      return '';
    }

    const datePipe = new DatePipe('en-US');
    return datePipe.transform(fechaObj, 'dd MMM yyyy') || '';
  }
}