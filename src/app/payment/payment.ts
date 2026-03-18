import { ChangeDetectorRef, Component } from '@angular/core';
import { Accounts } from './accounts';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Transaction } from './transaction';

@Component({
	selector: 'app-payment',
	imports: [CommonModule, FormsModule],
	templateUrl: './payment.html',
	styleUrls: ['./payment.css'],
})
export class Payment {
	constructor(private accountsService: Accounts, private cd: ChangeDetectorRef, private transactionService: Transaction) { }
	accounts!: any
	amount!: number
	payer!: any
	payee!: any
	payerBalance!: number
	currency!: string
	currencies: string[] = [
		'INR',
		'USD',
		'AUD',
		'CNY',
		'HKD',
		'TWD',
		'SGD',
		'GBP',
		'EUR',
		'JPY',
		'KWD'
	]
	currencyDecimals: Map<string, number> = new Map([
		['INR', 2],
		['USD', 2],
		['AUD', 2],
		['CNY', 2],
		['HKD', 2],
		['TWD', 2],
		['SGD', 2],
		['GBP', 2],
		['EUR', 2],
		['JPY', 0],
		['KWD', 3]
	])

	private getAccounts() {
		console.log("Fetching accounts")
		this.accountsService.getAccounts().subscribe((res) => {
			console.log('getAccounts().subscribe res:', res)
			this.accounts = res.data.accounts
			this.cd.detectChanges()
		})
	}

	selectPayer(acct: any) {
		this.payer = acct
		console.log('selectPayer:', this.payer)
	}

	selectPayee(acct: any) {
		this.payee = acct
		console.log('selectPayee:', this.payee)
	}

	selectCcy(ccy: any) {
		this.currency = ccy
		console.log('selectCcy:', this.currency)
	}

	getBalance(acct: any) {
		const dec = this.currencyDecimals.get(acct.Currency) ?? 2
		const balance = acct.Balance / Math.pow(10, dec)
		this.payerBalance = balance
		console.log('getBalance:', balance)
	}

	sendPaymentRequest() {
		const message = `${this.payer.Name} is sending ${this.payee.Name} ${this.currency}${this.amount}. Is this correct?`;
		if (confirm(message)) {
			let txnReq = {
				debtorId: this.payer.Id,
				creditorId: this.payee.Id,
				amount: this.amount,
				currency: this.currency
			}
			console.log("Payment confirmed, txnReq: %j", txnReq);

			this.transactionService.createTxnReq(txnReq).subscribe({
				next: res => console.log('Success', res),
				error: err => console.error('Error', err)
			})
		} else {
			console.log("Payment cancelled");
		}
	}

	ngOnInit() {
		console.log('ngOnInit called');
		this.getAccounts()
	}
}