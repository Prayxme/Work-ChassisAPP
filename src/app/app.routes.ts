import { Routes } from '@angular/router';
import { FormularioComponent } from "./components/formulario/formulario.component";    
import { ListadoComponent } from "./components/listado/listado.component";
import { LandingComponent } from "./landing/landing.component";

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'upload', component: FormularioComponent },
    { path: 'list', component: ListadoComponent },
    { path: '**', redirectTo: '' },
];
