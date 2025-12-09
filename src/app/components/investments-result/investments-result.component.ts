import { Component, computed, inject } from '@angular/core';
import { InvestmentService } from '../../services/investment.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-investments-result',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './investments-result.component.html',
  styleUrl: './investments-result.component.css'
})
export class InvestmentsResultComponent {
  private investmentService = inject(InvestmentService);

  data = computed(() => this.investmentService.annualData());
}
