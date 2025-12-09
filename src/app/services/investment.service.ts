import { Injectable, signal } from '@angular/core';
type AnnualData = {
  year: number,
  interest: number,
  valueEndOfYear: number,
  annualInvestment: number,
  totalInterest: number,
  totalAmountInvested: number,
}

type CalculateInvestmentProps = {
  initialInvestment: number,
  annualInvestment: number,
  expectedReturn: number,
  duration: number
}

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {
  annualData = signal<AnnualData[] | null>(null);

  calculateInvestmentResults( data: CalculateInvestmentProps) {
    console.log('calculateInvestmentResults')
    const annualData = [];
    let investmentValue = data.initialInvestment;

    for (let i = 0; i < data.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (data.expectedReturn / 100);
      investmentValue += interestEarnedInYear + data.annualInvestment;
      const totalInterest =
        investmentValue - data.annualInvestment * year - data.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: data.initialInvestment + data.annualInvestment * year,
      });
    }

    this.annualData.set(annualData);
  }
}
