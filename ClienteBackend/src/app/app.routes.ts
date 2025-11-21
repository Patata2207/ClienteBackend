import { Routes } from '@angular/router';
import { Visitas } from './visitas/visitas';


export const routes: Routes = [
	{ path: '', component: Visitas },
	{ path: 'visitas', component: Visitas },
	{ path: '**', redirectTo: '', pathMatch: 'full' }
];
