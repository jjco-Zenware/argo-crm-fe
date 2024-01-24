import { Component, OnDestroy, OnInit } from '@angular/core';
import { Assignees, Hora, Integrante, Reunion } from '@interfaces';
import { Subscription } from 'rxjs';
import { DashboardService } from '../dashboard.service';
import { SharedAppService } from '@sharedAppService';
import { DialogService} from 'primeng/dynamicdialog';
import { CDatoReunionComponent } from '../c-dato-reunion/c-dato-reunion.component';
import { constantesLocalStorage } from '@constantes';

@Component({
  selector: 'app-c-reunion',
  templateUrl: './c-reunion.component.html',
  styleUrls: ['./c-reunion.component.scss']
})
export class CReunionComponent implements OnInit, OnDestroy {
  $listSubcription: Subscription[] = [];
  dailyReunion: Reunion[] = [];
  totalReunion: number = 0;

  constructor(
    private serviceDashboard: DashboardService,
    private serviceSharedApp: SharedAppService,
    public dialogService: DialogService) { }

  ngOnInit(): void {
    this.listarReunion();
  }

  ngOnDestroy() {
    if (this.$listSubcription != undefined) {
      this.$listSubcription.forEach((sub) => sub.unsubscribe());
    }
  }

  listarReunion() {
    const $listarReunion = this.serviceDashboard.listarReunion(constantesLocalStorage.idusuario).subscribe({
      next: (rpta: any) => {
        this.dailyReunion = rpta
        this.totalReunion = this.dailyReunion.length;
      },
      error: (err) => {
        this.serviceSharedApp.messageToast();
      },
      complete: () => { },
    });
    this.$listSubcription.push($listarReunion)
  }

  crearReunion() {
    const ref = this.dialogService.open(CDatoReunionComponent, {
      data: { },
      header: 'Reuniones',
      width: '40%',
      styleClass: 'testDialog',
      //height: '38%',
      closeOnEscape: false,
      closable: true,
    });
    ref.onClose.subscribe(() => {
      this.listarReunion();
    });

  }

  /*async signIn() {

    const msalInstance = new PublicClientApplication({
      auth: {
        //clientId: '3bb562c7-47f1-4ab6-8b75-030fc34f0682',
        clientId: '4ef23981-3c3f-49a5-8e58-419ed530d5bb',
        authority: 'https://login.microsoftonline.com/02157777-a391-40f4-b293-125e2aee9f72',
        redirectUri: 'http://localhost:4200/',
      },
      system: {
        allowNativeBroker: true,
      },
    });
    try {
      console.log("msalInstance : ", msalInstance);
      await msalInstance.initialize();
      //const request = { scopes: ["openid", "profile"] };
      const _login = await msalInstance.loginPopup();
      console.log("_login : ", _login);

      msalInstance.setActiveAccount(null);
      const _acquiereToken = msalInstance.acquireTokenSilent({ scopes: ["User.Read", "User.Write", "Calendar.Read", "OnlineMeetings.Read", "OnlineMeetings.ReadWrite"] });
      var accessToken = (await _acquiereToken).accessToken;
      await this.callGraphApi(accessToken);

      //await this.callGraphApi(_login.accessToken);
      //const _token = await msalInstance.acquireTokenPopup(request);
      //console.log("_token : ", _token);

      console.log("msalInstance 01 : ", msalInstance);
    } catch (error) {
      console.log("error : ", error);
    }

  }

  async callGraphApiGET(accessToken: string) {
    console.log("callGraphApi 01 : ", accessToken);

    const graphApiUrl = 'https://graph.microsoft.com/v1.0/me';

    const response = await fetch(graphApiUrl, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      }
    });

    console.log("callGraphApi rpta : ", response)

    if (response.ok) {
      const data = await response.json();
      console.log('Respuesta de la API de Microsoft Graph : ', data);
    } else {
      console.error('Error al llamar a la API de Microsoft Graph:', await response.text());
    }
  }

  async callGraphApi(accessToken: string) {
    console.log("callGraphApi 01 : ", accessToken);

    const graphApiUrl = 'https://graph.microsoft.com/v1.0/me/events';
    //const _body = '{"subject":"Reunion 02 - App-Zenware","start":{"dateTime":"2023-09-29T15:45:00","timeZone":"Pacific Standard Time"},"end":{"dateTime":"2023-09-29T16:00:00","timeZone":"Pacific Standard Time"},"body":"Este es una solicitud online meeting desde App ZENWARE","attendees":[{"emailAddress":{"address":"alberto@zenware-la.com"},"type":"required"},{"emailAddress":{"address":"shirley@zenware-la.com"},"type":"required"},{"emailAddress":{"address":"jjcastilloo79@gmail.com"},"type":"required"}],"isOnlineMeeting":"true","allowNewTimeProposals":"true","transactionId":"12345-94949494abcde"}';
    const _body = '{"subject": "Mi primer Teams","body": {"ContentType": "HTML","Content": "Este es una solicitud online meeting"},"start": {"dateTime": "2023-10-05T15:00:00","timeZone": "America/Lima"},"end": {"dateTime": "2023-10-05T16:00:00","timeZone": "America/Lima"},"location": {"displayName": "Oficina Zenware"},"attendees": [{"emailAddress": {"address": "alberto@zenware-la.com"},"type": "required"},{"emailAddress": {"address": "shirley@zenware-la.com"},"type": "required"},{"emailAddress": {"address": "jjcastilloo79@gmail.com"},"type": "required"}],"isOnlineMeeting": true,"allowNewTimeProposals": true,"transactionId": "12345-94949494abcde1"}';

    const response = await fetch(graphApiUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: _body
    });

    console.log("callGraphApi post rpta : ", response)

    if (response.ok) {
      const data = await response.json();
      console.log('Respuesta de la API de Microsoft Graph : ', data);
    } else {
      console.error('Error al llamar a la API de Microsoft Graph:', await response.text());
    }
  }*/

}
