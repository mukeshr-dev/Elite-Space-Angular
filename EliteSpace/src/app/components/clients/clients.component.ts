import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
interface Stat {
  label: string;
  target: number;
  current: number;
  suffix?: string;
}

@Component({
  selector: 'app-clients',
  imports: [CommonModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css'
})
export class ClientsComponent implements AfterViewInit {

  @ViewChild('statsSection', { static: true }) section!: ElementRef;

  stats: Stat[] = [
    { label: 'Completed Projects', target: 500, current: 0, suffix: '+' },
    { label: 'Years In The Market', target: 25, current: 0, suffix: '+' },
    { label: 'Employees', target: 250, current: 0, suffix: '+' },
    { label: 'Facility', target: 15000, current: 0, suffix: 'SQFT' }
  ];

  hasAnimated = false;

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !this.hasAnimated) {
        this.hasAnimated = true;
        this.startCounters();
      }
    }, { threshold: 0.3 });

    observer.observe(this.section.nativeElement);
  }

  startCounters(): void {
    this.stats.forEach(stat => this.animate(stat));
  }

  animate(stat: Stat): void {
    const duration = 1200; // total animation time (ms)
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      stat.current = Math.floor(progress * stat.target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        stat.current = stat.target; // ensure exact stop
      }
    };

    requestAnimationFrame(step);
  }
}