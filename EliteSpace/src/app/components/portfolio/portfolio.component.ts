import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css'
})
export class PortfolioComponent {

 constructor(private router: Router) {}

  openPortfolio(type: 'photos' | 'progress' | 'videos') {
    this.router.navigate(['/portfolio', type]);
  }

}


