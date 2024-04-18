import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ConfirmationService, MegaMenuItem, MessageService } from 'primeng/api';
import { LayoutService } from '../service/app.layout.service';
import { constantesLocalStorage } from '@constantes';
import { Router, RouterLinkWithHref } from '@angular/router';
import { LocalStorageService } from '@localStorage';
import { MsalService } from '@azure/msal-angular';
import { CloudConfig, Cloudinary, CloudinaryImage, URLConfig } from '@cloudinary/url-gen'
import { fill } from '@cloudinary/url-gen/actions/resize';
import { environment } from 'src/environments/environment';
import { ScriptService } from './script.service';
import { MenuService } from '../app.menu.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html'
})
export class AppTopbarComponent implements OnInit, OnDestroy {
    $listSubcription: Subscription[] = [];
    @ViewChild('menuButton') menuButton!: ElementRef;
    @ViewChild('mobileMenuButton') mobileMenuButton!: ElementRef;
    @ViewChild('searchInput') searchInput!: ElementRef;

    activeItem!: number;
    nomUsuario: string = '';
    nomImagen: string = '';
    visible: boolean = false;
    img!: CloudinaryImage;

    uploadedImage = '';
    isDisabled = false;
    uploadedImages: string[] = [];
    cloudName = environment.CLOUD_NAME;
    uploadPreset = environment.UPLOAD_PRESET;
    logoUsuario: String = ''
    visUpload: boolean = false;

    nomusuario: string = '';
    url1: string = "";
    email: string = "";

    //window: any;

    constructor(public layoutService: LayoutService, public el: ElementRef,
        private confirmationService: ConfirmationService,
        private localStorageService: LocalStorageService,
        protected router: Router,
        private authService: MsalService,
        private scriptService: ScriptService,
        private menuService: MenuService,
        private messageService: MessageService
    ) {0
        this.nomUsuario = constantesLocalStorage.nombreUsuario;
        this.nomImagen = constantesLocalStorage.imagen;
        this.logoUsuario = constantesLocalStorage.imagen; //'assets/demo/images/avatar/' + this.nomImagen
        this.scriptService.load('uw');
    }

    ngOnInit(): void {
        /*const cloudConfig = new CloudConfig({ cloudName: 'walla-pe' });
        const urlConfig = new URLConfig({ secure: true });

        // Instantiate and configure a CloudinaryImage object.
        //this.img = new CloudinaryImage('docs/shoes', cloudConfig, urlConfig);
        this.img = new CloudinaryImage('zenware/avatar', cloudConfig, urlConfig);
        this.img.resize(fill().width(250).height(250));*/
        //
    }

    ngOnDestroy() {
        if (this.$listSubcription != undefined) {
          this.$listSubcription.forEach((sub) => sub.unsubscribe());
        }
    }

    get mobileTopbarActive(): boolean {
        return this.layoutService.state.topbarMenuActive;
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }

    onRightMenuButtonClick() {
        this.layoutService.openRightSidebar();
    }

    onMobileTopbarMenuButtonClick() {
        this.layoutService.onTopbarMenuToggle();
    }

    focusSearchInput() {
        setTimeout(() => {
            this.searchInput.nativeElement.focus()
        }, 0);
    }

    logOff() {

        this.localStorageService.limpiar();
        this.router.navigate(['/']);

        this.authService.logoutPopup({
            mainWindowRedirectUri: "/"
        });

    }

    verPerfil() {
        
        const verPerfil = this.menuService.TraerUnoUsuario(constantesLocalStorage.idusuario)
            .subscribe({
                next: (rpta:any) => {
                    console.log("verPerfil : ", rpta);
                    //this._usuario = rpta.nomusuario;;
                    this.nomusuario = rpta.nomusuario;
                    this.email = rpta.email;
                    
                    this.visible = true
                },
                error:(err)=>{
                    console.error('error : ',err)
                    
                },
                complete:() => { }
            });
        this.$listSubcription.push(verPerfil)
       

    }

    guardarUsuarioPerfil(){

        const objeto = {
            idUsuario: constantesLocalStorage.idusuario,
            nomusuario: this.nomusuario,
            url1: this.url1,
            imagen: this.logoUsuario
        }

        const guardarUsuarioPerfil = this.menuService.GuardarUsuarioPerfil(objeto)
            .subscribe({
                next: (rpta:any) => {
                    console.log("guardarUsuarioPerfil : ", rpta);

                    if (rpta.procesoSwitch == 0){
                        this.messageService.add({severity: 'success', detail: rpta.mensaje });
                        this.visible = false;
                        }else{
                            this.messageService.add({severity: 'error', detail: rpta.mensaje });
                        }
                                     
                    
                },
                error:(err)=>{
                    console.error('error : ',err)                    
                },
                complete:() => { }
            });
        this.$listSubcription.push(guardarUsuarioPerfil)
    }

    uploadWidget = (): void => {
        this.visUpload = true;
        this.isDisabled = true;
        console.log("processResults cloudName : ", this.cloudName);
        console.log("processResults uploadPreset : ", this.uploadPreset);

        window.cloudinary.openUploadWidget(
            {
                cloudName: this.cloudName,
                uploadPreset: this.uploadPreset,
                sources: ['local', 'url'],
                tags: ['zenware-avatar'],
                clientAllowedFormats: ['image'],
                resourceType: 'image',
                multiple: false,
            },
            this.processResults
        );
    };

    processResults = (error: any, result: any): void => {
        console.log("processResults error : ", error);
        console.log("processResults result : ", result);

        if (result.event === 'close') {
            this.isDisabled = false;
        }
        if (result && result.event === 'success') {
            const secureUrl = result.info.secure_url;
            console.log("secureUrl : ", secureUrl);
            const previewUrl = secureUrl.replace('/upload/', '/upload/w_400/');
            this.uploadedImages.push(previewUrl);
            this.isDisabled = false;
            this.logoUsuario = secureUrl;
            console.log("logoUsuario : ", this.logoUsuario);
            //this.guardarFoto()
        }
        if (error) {
            this.isDisabled = false;
        }
        this.visUpload = false;
    };

    guardarFoto(){
        const objeto = {
            idUsuario: constantesLocalStorage.idusuario,
            urlFoto: this.logoUsuario
        }
        const guardarFotoCloudinary = this.menuService.guardarFotoCloudinary(objeto)
            .subscribe({
                next: (rpta:any) => {
                    console.log("guardarFotoCloudinary : ", rpta);
                    
                },
                error:(err)=>{
                    console.error('error : ',err)
                    
                },
                complete:() => { }
            });
        this.$listSubcription.push(guardarFotoCloudinary)
    }
}
