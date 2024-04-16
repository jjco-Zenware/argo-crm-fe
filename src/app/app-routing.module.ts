import { NgModule } from '@angular/core';
import { ExtraOptions, RouterModule, Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { BrowserUtils } from '@azure/msal-browser';

const routerOptions: ExtraOptions = {
    anchorScrolling: 'enabled',
    //useHash: true,
    //initialNavigation: !BrowserUtils.isInIframe() && !BrowserUtils.isInPopup() ? 'enabledNonBlocking' : 'disabled' // Set to enabledBlocking to use Angular Universal
};

const routes: Routes = [
    { path: '', redirectTo: '/auth', pathMatch:'full' },
    { path: 'auth', data: { breadcrumb: 'auth' }, loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
    { path: 'pages', data: { breadcrumb: 'Pages' }, loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule), canActivate: [MsalGuard] }
];

@NgModule({
    imports: [RouterModule.forRoot(routes, routerOptions)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
