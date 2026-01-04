import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-service-pair',
  imports: [CommonModule],
  templateUrl: './service-pair.component.html',
  styleUrl: './service-pair.component.css'
})
export class ServicePairComponent implements OnInit, OnDestroy {

  activeIndex = 0;
  intervalId: any;
  isTransitioning = true;

  originalItems = [
    {
      title: 'TURNKEY FIT-OUTS',
      short: 'One-stop solution',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      description: 'From palaces to studios, 5-star hotels to retail stores.'
    },
    {
      title: 'DECORATIVE WALLS & FLOORS',
      short: 'In-house artisans',
      image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c',
      description: 'Specially trained artisans creating premium finishes.'
    },
    {
      title: 'DESIGN HUB',
      short: 'Design community',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2',
      description: 'Connecting designers to an exclusive network.'
    },
    {
      title: 'TRANSFORMATIONS',
      short: 'Asset value growth',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e',
      description: 'Helping clients increase real estate value.'
    }
  ];

  // clone first slide at the end
  items = [...this.originalItems, this.originalItems[0]];

  ngOnInit(): void {
    this.startAutoRotate();
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  startAutoRotate(): void {
    this.intervalId = setInterval(() => {
      this.next();
    }, 3000);
  }

  next(): void {
    this.isTransitioning = true;
    this.activeIndex++;

    // when we hit the clone
    if (this.activeIndex === this.items.length - 1) {
      setTimeout(() => {
        this.isTransitioning = false; // remove animation
        this.activeIndex = 0;         // jump to real first
      }, 800); // must match CSS transition duration
    }
  }

  setActive(index: number): void {
    clearInterval(this.intervalId);
    this.isTransitioning = true;
    this.activeIndex = index;
    this.startAutoRotate();
  }
}