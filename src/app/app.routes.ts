import { Routes } from '@angular/router';
import { Payment } from './payment/payment';
import { Enquiry } from './enquiry/enquiry';

export const routes: Routes = [
	{ path: 'payment', component: Payment },
	{ path: 'enquiry', component: Enquiry },
	{ path: '', redirectTo: '/payment', pathMatch: 'full' },
	{ path: '**', redirectTo: '/payment', pathMatch: 'full' }
];
