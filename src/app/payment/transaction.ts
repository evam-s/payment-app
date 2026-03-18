import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments';

@Injectable({
	providedIn: 'root',
})
export class Transaction {
	constructor(private htc: HttpClient) { }
	private url = 'http://' + environment.testingHost + ':' + environment.testingPort + '/createPacs008'

	createTxnReq(txReq: any) {
		return this.htc.post(this.url, txReq, { headers: { 'Content-Type': 'application/json' } });
	}
}
