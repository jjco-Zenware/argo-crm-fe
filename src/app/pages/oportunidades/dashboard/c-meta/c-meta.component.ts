import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-c-meta',
  templateUrl: './c-meta.component.html',
  styleUrls: ['./c-meta.component.scss']
})
export class CMetaComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  listaMetas:any[]=[];

  constructor() { }

  ngOnInit(): void { 
    this.cargaMetas();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  cargaMetas(){
    this.listaMetas.push(
      {
        titulo: 2023,
        total: '60 % de 10 000 000.00',
        porcentajeBar: 60
      },
      {
        titulo: 'Q4',
        total: '40 % de 2 000 000.00',
        porcentajeBar: 40
      }
    )
  }

}