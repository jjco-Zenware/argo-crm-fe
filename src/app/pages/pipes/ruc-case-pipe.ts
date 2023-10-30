import { Pipe, PipeTransform } from "@angular/core";

@Pipe({ name: "onlyNumber" })

export class OnlyNumberPipe implements PipeTransform {
  transform(value: string): string {
    let ruc = value.replace(/[-.,[\]()\s]+/g, '');
    console.log('value...',value);
    console.log('ruc...', ruc);
    return ruc;
  }
}
