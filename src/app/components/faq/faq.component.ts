import { Component } from '@angular/core';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FaqComponent {
  readonly faqs = [
    {
      question: 'Are there any fees charged by Sarathi?',
      answer: 'The following services from Sarathi are offered free of charge: Portfolio Review, Personal Financial Planning, and Retirement Planning (estimating how much corpus you need for retirement). Sarathi does not charge clients directly for these services. Instead, as an AMFI-registered Mutual Fund Distributor, we earn trail commissions from mutual fund houses (AMCs).'
    },
    {
      question: 'Can I redeem my investments in case of an emergency?',
      answer: 'In most cases, yes—you can redeem your investments whenever an urgent need arises. However, withdrawing before you reach your financial goal is generally not advisable, as early redemptions may attract exit loads and short-term capital gains tax. To avoid dipping into your long-term investments, we strongly recommend building a dedicated emergency fund equal to 6 months of your monthly expenses.'
    },
    {
      question: 'I am already investing in mutual funds. What does Sarathi offer that is new for me?',
      answer: 'Even if you already hold mutual funds, a fresh portfolio review can uncover gaps that are easy to miss. We use a structured, data-driven approach to evaluate your existing schemes—checking for consistent performance, fund overlap, overall diversification, and more—so your portfolio stays aligned with your goals.'
    },
    {
      question: 'Are there any SIP bounce charges?',
      answer: 'Yes. If your bank account has insufficient funds on the scheduled SIP debit date, your bank may levy bounce charges starting from ₹250 (exact charges vary by bank).'
    },
    {
      question: 'I already have corporate health insurance. Do I need a personal plan too?',
      answer: 'It is generally best to buy personal health insurance as early as possible, even if your employer already covers you. Relying solely on office insurance leaves a few key gaps: corporate coverage may be insufficient for major medical expenses, coverage typically ends if you change jobs or face a layoff, and buying a personal plan later in life can be difficult and costly—particularly if you have pre-existing conditions. Holding both a corporate plan and a personal health insurance policy is an effective way to stay continuously protected.'
    }
  ];
}
