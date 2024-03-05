import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIChart } from 'primeng/chart';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { Customer } from '@interfaces';

@Component({
  selector: 'app-c-dist-oportunidad',
  templateUrl: './c-dist-oportunidad.component.html',
  styleUrls: ['./c-dist-oportunidad.component.scss']
})
export class CDistOportunidadComponent implements OnInit, OnDestroy {
  @ViewChild('doughnut') doughnutViewChild!: UIChart;
  $listSubcription: Subscription[] = [];
  doughnutData: any;
  doughnutOptions: any;
  totalCloWon!: number;
  totalCloLos!: number;
  chartOptionsData: number[] = [];
  chartOptionsLabel: string[] = [];
  chartOptions = {};
  customers!: Customer[];

  constructor(private serviceDashboard: DashboardService,) { }

  ngOnInit(): void {
    this.getDataFunnel();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  changeDoughnutDataView() {
    if (this.doughnutViewChild.chart.options.circumference === 180) {
      this.doughnutViewChild.chart.options.circumference = 360;
      this.doughnutViewChild.chart.options.rotation = -45;
    } else {
      this.doughnutViewChild.chart.options.circumference = 180;
      this.doughnutViewChild.chart.options.rotation = -90;
    }

    this.doughnutViewChild.chart.update();
  }

  cargarDataChart(data: any) {
    this.chartOptionsLabel = [];
    this.chartOptionsData = [];
    data.forEach((item: any) => {
      this.chartOptionsLabel.push(item.name)
      this.chartOptionsData.push(item.y)
      if (item.name === 'CLOSED WON') {
        this.totalCloWon = item.y;

      }
      if (item.name === 'CLOSED LOST') {
        this.totalCloLos = item.y;
      }
    });
    this.doughnutChartInit();
  }

  doughnutChartInit() {
    this.doughnutData = this.getDoughnutData();
    this.doughnutOptions = this.getDoughnutOptions();
  }

  getDoughnutData() {
    const { blueColor, deeppurpleColor, cyanColor, brownColor, greenColor,
      lightgreenColor, orangeColor } = this.getColors();
    const borderColor = getComputedStyle(document.body).getPropertyValue('--surface-border') || 'rgba(160, 167, 181, .3)';

    return {
      labels: this.chartOptionsLabel, //['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      datasets: [
        {
          data: this.chartOptionsData, //[11, 29, 71, 33, 28, 95, 6],
          backgroundColor: [blueColor, deeppurpleColor, cyanColor, brownColor, greenColor, lightgreenColor, orangeColor],
          borderColor
        }
      ]
    };
  }

  getDoughnutOptions() {
    const textColor = getComputedStyle(document.body).getPropertyValue('--text-color') || 'rgba(0, 0, 0, 0.87)';
    const fontFamily = getComputedStyle(document.body).getPropertyValue('--font-family');
    return {
      plugins: {
        legend: {
          position: 'top',
          labels: {
            fontFamily,
            color: textColor
          }
        },
      },
      circumference: 180,
      rotation: -90,
      animation: {
        animateScale: true,
        animateRotate: true
      }
    };
  }

  getColors() {
    const isLight = true;
    return {
      pinkColor: isLight ? '#EC407A' : '#F48FB1',
      purpleColor: isLight ? '#AB47BC' : '#CE93D8',
      deeppurpleColor: isLight ? '#7E57C2' : '#B39DDB',
      indigoColor: isLight ? '#5C6BC0' : '#9FA8DA',
      blueColor: isLight ? '#42A5F5' : '#90CAF9',
      lightblueColor: isLight ? '#29B6F6' : '#81D4FA',
      cyanColor: isLight ? '#00ACC1' : '#4DD0E1',
      tealColor: isLight ? '#26A69A' : '#80CBC4',
      greenColor: isLight ? '#66BB6A' : '#A5D6A7',
      lightgreenColor: isLight ? '#9CCC65' : '#C5E1A5',
      limeColor: isLight ? '#D4E157' : '#E6EE9C',
      yellowColor: isLight ? '#FFEE58' : '#FFF59D',
      amberColor: isLight ? '#FFCA28' : '#FFE082',
      orangeColor: isLight ? '#FFA726' : '#FFCC80',
      deeporangeColor: isLight ? '#FF7043' : '#FFAB91',
      brownColor: isLight ? '#8D6E63' : '#BCAAA4'
    };
  }

  getDataFunnel() {
    //this.setSpinner(true);
    const obtenerFunnel = this.serviceDashboard.obtenerFunnel(2).subscribe({
      next: (rpta: any) => {
        this.chartOptions = rpta[0];
        this.cargarDataChart(rpta[0].data[0].dataPoints);
        //this.setSpinner(false);
      },
      error: (err) => {
        console.error('error : ', err);
        /*this.setSpinner(false);
        this.messageService.clear();
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: mensajesQuestion.msgErrorGenerico,
        });*/
      },
      complete: () => { },
    });
  }

  /*cargarDataChart(data:any){
    this.chartOptionsLabel = [];
    this.chartOptionsData = [];
    data.forEach((item:any) => {
        this.chartOptionsLabel.push(item.name)
        this.chartOptionsData.push(item.y)
        if (item.name === 'CLOSED WON') {
            this.totalCloWon = item.y;

        }
        if (item.name === 'CLOSED LOST') {
            this.totalCloLos = item.y;
        }
    });
    this.doughnutChartInit();
  }*/
}
