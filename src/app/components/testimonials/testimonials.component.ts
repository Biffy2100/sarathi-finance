import { Component } from '@angular/core';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  readonly testimonials = [
    {
      quote: 'I have had a very positive experience working with Sujit as my Financial Advisor. His professional approach, sound financial knowledge and ability to understand individual financial needs make him a dependable advisor. He is approachable, patient and takes the time to explain various investment options, ensuring that decisions are well-informed.',
      name: 'Adolf Pais',
      detail: 'Client testimonial',
      image: 'assets/testimonials/adolf-pais.png'
    },
    {
      quote: 'Before working with Sujit, my investments were scattered across random schemes, and some of the plans were overlapping. We reviewed everything. Sujit helped me exit underperforming schemes in a tax-efficient way and consolidated my portfolio into a clean, easy-to-track allocation. Periodic reviews and having a clear roadmap have made investing stress-free and disciplined.',
      name: 'Pradyumna Mate',
      detail: 'Client testimonial',
      image: 'assets/testimonials/pradyumna-mate.png'
    },
    {
      quote: 'Working together on future investments, understanding the benefits, and exploring a futuristic vision has really helped me gain clarity and confidence in making the right financial decisions. Sujit is not just my mentor but also a wonderful advisor who genuinely guides me towards making the best choices for my future.',
      name: 'Trupti Bhujbal',
      detail: 'Client testimonial',
      image: 'assets/testimonials/trupti-bhujbal.png'
    }
  ];
}
