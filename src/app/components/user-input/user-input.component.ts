import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { InvestmentService } from '../../services/investment.service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  private investmentService = inject(InvestmentService);
  initialInvestment = signal('0');
  anualInvestment = signal('0');
  expectedReturn = signal('5');
  duration = signal('10');

  onCalculate(){
    const data = {
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.anualInvestment(),
      expectedReturn: +this.expectedReturn(),
      duration: +this.duration()
    }
    this.investmentService.calculateInvestmentResults(data);
    this.initialInvestment.set('0');
    this.anualInvestment.set('0')
  }
}
