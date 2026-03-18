import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { Eventlog } from './eventlog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
	selector: 'app-enquiry',
	imports: [CommonModule, FormsModule],
	templateUrl: './enquiry.html',
	styleUrl: './enquiry.css',
})
export class Enquiry {
	constructor(private EventlogService: Eventlog, private cd: ChangeDetectorRef) { }
	@Input() searchedPo!: string
	eventLogs !: any

	getEventLogs(po: string) {
		if (this.eventLogs?.length > 0) {
			this.eventLogs = [];
		}

		this.EventlogService.getEventlog(po).subscribe((res) => {
			console.log('getAccounts().subscribe res:', res)
			this.eventLogs = [...res.data.eventlog]
			this.cd.detectChanges()
		})
	}
}