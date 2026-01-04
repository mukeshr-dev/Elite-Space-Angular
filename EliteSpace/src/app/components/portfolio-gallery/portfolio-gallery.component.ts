import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-portfolio-gallery',
  imports: [CommonModule],
  templateUrl: './portfolio-gallery.component.html',
  styleUrl: './portfolio-gallery.component.css'
})
export class PortfolioGalleryComponent implements OnInit {

  pageTitle = '';
  images: string[] = [];

  constructor(private route: ActivatedRoute, private router: Router) { }

  goToPortfolio(): void {
    this.router.navigate(['/'], { fragment: 'projects' });
  }


  ngOnInit(): void {
    const type = this.route.snapshot.paramMap.get('type');

    switch (type) {
      case 'photos':
        this.pageTitle = 'PROJECT PHOTOS';
        this.images = this.photoImages();
        break;

      case 'progress':
        this.pageTitle = 'WORK IN PROGRESS';
        this.images = this.progressImages();
        break;

      case 'videos':
        this.pageTitle = 'PROJECT VIDEOS';
        this.images = this.videoImages();
        break;
    }
  }

  photoImages() {
    return [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      'https://images.unsplash.com/photo-1618220179428-22790b461013',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c'
    ];
  }

  progressImages() {
    return [
      'https://images.unsplash.com/photo-1581090700227-1e37b190418e',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc',
      'https://images.unsplash.com/photo-1581092160607-ee67b0b7ac98'
    ];
  }

  videoImages() {
    return [
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed',
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed',
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed'
    ];
  }
}
