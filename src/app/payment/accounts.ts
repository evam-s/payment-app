import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments'

@Injectable({
	providedIn: 'root',
})
export class Accounts {
	private url = 'http://' + environment.backendHost + ':' + environment.backendPort + '/query'

	constructor(private htc: HttpClient) { }

	getAccounts(): Observable<any> {
		console.log('URL:', this.url)
		return this.htc.post<any>(this.url, {
			"query": "query { accounts { Id Name Currency Balance } }"
		}
		)
	}
}
