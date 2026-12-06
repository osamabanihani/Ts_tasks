import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
@Component({ selector: 'app-confirmation', imports: [CurrencyPipe, RouterLink], templateUrl: './confirmation.html' })
export class Confirmation {
  order = inject(OrderService).lastOrder;
}
