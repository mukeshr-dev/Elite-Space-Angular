import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {

  constructor(private router: Router) {}

  services = [
    {
      name: 'Glass Works',
      key: 'glass',
      image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed'
    },
    {
      name: 'AC Works',
      key: 'ac',
      image: 'https://images.unsplash.com/photo-1581092919535-7146c2e0f0c1'
    },
    {
      name: 'Electrical Works',
      key: 'electrical',
      image: 'https://images.unsplash.com/photo-1581090700227-1e37b190418e'
    },
    {
      name: 'Interior Works',
      key: 'interior',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    }
  ];

  onServiceClick(serviceKey: string): void {
    this.router.navigate(['/service', serviceKey]);
  }
}
