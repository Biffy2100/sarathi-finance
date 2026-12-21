import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { TranslatePipe } from '../../translate.pipe';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent implements OnInit, AfterViewInit, OnDestroy {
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

  activeIndex = 0;
  trackPosition = 1;
  transitionEnabled = false;
  hovered = false;
  keyboardFocused = false;

  private autoplayTimer?: ReturnType<typeof setInterval>;
  private reducedMotion = false;
  private reducedMotionQuery?: MediaQueryList;
  private touchStartX?: number;

  get carouselItems(): (typeof this.testimonials[number])[] {
    if (!this.testimonials.length) {
      return [];
    }
    return [this.testimonials[this.testimonials.length - 1], ...this.testimonials, this.testimonials[0]];
  }

  get trackTransform(): string {
    return `translate3d(-${this.trackPosition * 100}%, 0, 0)`;
  }

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionChange);
    this.trackPosition = this.testimonials.length ? 1 : 0;
  }

  ngAfterViewInit(): void {
    requestAnimationFrame(() => {
      this.transitionEnabled = !this.reducedMotion;
      this.startAutoplay();
    });
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    this.reducedMotionQuery?.removeEventListener('change', this.onReducedMotionChange);
  }

  setHovered(hovered: boolean): void {
    this.hovered = hovered;
  }

  setKeyboardFocused(focused: boolean): void {
    this.keyboardFocused = focused;
  }

  previous(): void {
    if (!this.testimonials.length) {
      return;
    }
    this.transitionEnabled = !this.reducedMotion;
    this.trackPosition -= 1;
    this.activeIndex = (this.activeIndex - 1 + this.testimonials.length) % this.testimonials.length;
    this.restartAutoplay();
  }

  next(): void {
    if (!this.testimonials.length) {
      return;
    }
    this.transitionEnabled = !this.reducedMotion;
    this.trackPosition += 1;
    this.activeIndex = (this.activeIndex + 1) % this.testimonials.length;
    this.restartAutoplay();
  }

  goTo(index: number): void {
    if (!this.testimonials.length || index < 0 || index >= this.testimonials.length) {
      return;
    }
    this.transitionEnabled = !this.reducedMotion;
    this.trackPosition = index + 1;
    this.activeIndex = index;
    this.restartAutoplay();
  }

  onTransitionEnd(): void {
    if (!this.testimonials.length) {
      return;
    }

    if (this.trackPosition === this.testimonials.length + 1) {
      this.transitionEnabled = false;
      this.trackPosition = 1;
      requestAnimationFrame(() => {
        this.transitionEnabled = !this.reducedMotion;
      });
    } else if (this.trackPosition === 0) {
      this.transitionEnabled = false;
      this.trackPosition = this.testimonials.length;
      requestAnimationFrame(() => {
        this.transitionEnabled = !this.reducedMotion;
      });
    }
  }

  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX;
  }

  onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === undefined) {
      return;
    }

    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) {
      this.touchStartX = undefined;
      return;
    }

    const distance = endX - this.touchStartX;
    this.touchStartX = undefined;
    if (Math.abs(distance) < 45) {
      return;
    }

    if (distance < 0) {
      this.next();
    } else {
      this.previous();
    }
  }

  private readonly onReducedMotionChange = (event: MediaQueryListEvent): void => {
    this.reducedMotion = event.matches;
    this.transitionEnabled = !event.matches;
    this.restartAutoplay();
  };

  private startAutoplay(): void {
    this.stopAutoplay();
    if (this.reducedMotion || this.testimonials.length < 2) {
      return;
    }
    this.autoplayTimer = setInterval(() => {
      if (!this.hovered && !this.keyboardFocused) {
        this.next();
      }
    }, 7000);
  }

  private restartAutoplay(): void {
    this.startAutoplay();
  }

  private stopAutoplay(): void {
    if (this.autoplayTimer !== undefined) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = undefined;
    }
  }
}
