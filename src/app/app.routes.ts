  import { Routes } from '@angular/router';
  import { IndexBody } from './index-body/index-body';
  import { Servicios } from './pages/servicios/servicios';
  import { Acceder } from './pages/acceder/acceder';
  import { Registrarse } from './pages/registrarse/registrarse';

  export const routes: Routes = [
    { path: '', component: IndexBody },
    { path: 'servicios', component: Servicios },
    { path: 'acceder', component: Acceder },
    { path: 'registrarse', component: Registrarse },
    { path: '**', redirectTo: '' } // Corregido: '**' en lugar de '*'
  ];