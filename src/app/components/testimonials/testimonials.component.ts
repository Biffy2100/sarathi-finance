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
    },
    {
      quote: 'It has been a great experience working with Sujit. I truly appreciate his professionalism, dedication, and prompt support. He understands requirements well, provides valuable guidance, and consistently ensures a smooth and positive experience. I’m happy to recommend his services!',
      name: 'Deepak Prabhu',
      detail: 'Client testimonial',
      image: 'assets/testimonials/deepak-prabhu.png'
    },
    {
      quote: 'Sujit comes from a technocrat, i.e., engineering, background and brings meticulousness and a systematic way of working to his client advisory. He discusses with the client to understand the client’s investment objective, client’s income profile and client’s risk profile and then, after a thorough analysis, suggests multiple options/schemes to the client. Rather than pushing through a select few schemes, he gives a wide variety of choices of schemes as per the client’s investment objective.',
      name: 'Nitin Ambure',
      detail: 'Ex Vice President - NSDL / CDSL',
      image: 'assets/testimonials/nitin-ambure.jpg'
    }
  ];
}
