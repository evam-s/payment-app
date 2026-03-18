import { Injectable } from '@angular/core';
import { environment } from '../../environments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class Eventlog {
	private url = environment.backendHost + ':' + environment.backendPort + '/query'

	constructor(private htc: HttpClient) { }

	getEventlog(entityId: string): Observable<any> {
		return this.htc.post<any>(this.url, {
			"query": "query { eventlog(EntityId: \"" + entityId + "\") { ReqId EntityId EventId EventDate EventRemark AdditionalInfo Errors} }"
		}
		)
	}
}