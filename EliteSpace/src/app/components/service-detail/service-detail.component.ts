import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface ServiceRow {
  image: string;
  points: string[];
}

@Component({
  selector: 'app-service-detail',
  imports: [CommonModule],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.css'
})
export class ServiceDetailComponent implements OnInit {

  title = '';
  rows: ServiceRow[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const type = this.route.snapshot.paramMap.get('type');
    this.loadService(type);
  }

  loadService(type: string | null): void {

    /* ========= INTERIOR WORKS ========= */
    if (type === 'interior') {
      this.title = 'Interior Design';
      this.rows = [
        {
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format',
          points: [
            'Residential interiors tailored to modern lifestyles.',
            'Commercial interiors that enhance productivity.',
            'Retail & hospitality interiors focused on experience.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&q=80&auto=format',
          points: [
            'Colour consultation for visual balance.',
            'Lighting design that enhances ambience.',
            'Space planning for maximum efficiency.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80&auto=format',
          points: [
            'Project management from concept to completion.',
            'Custom furniture and bespoke finishes.',
            '3D visualization before execution.'
          ]
        }
      ];
    }

    /* ========= GLASS WORKS ========= */
    if (type === 'glass') {
      this.title = 'Glass Works';
      this.rows = [
        {
          image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format',
          points: [
            'Office glass partitions for openness.',
            'Frameless glass systems.',
            'Acoustic glass solutions.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80&auto=format',
          points: [
            'Structural glazing for facades.',
            'Glass balustrades and railings.',
            'Weather-resistant installations.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format',
          points: [
            'Custom glass fabrication.',
            'Precision installation.',
            'Safety-compliant systems.'
          ]
        }
      ];
    }

    /* ========= AC WORKS ========= */
    if (type === 'ac') {
      this.title = 'AC Works';
      this.rows = [
        {
          image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format',
          points: [
            'HVAC system design & installation.',
            'Energy-efficient cooling solutions.',
            'Load calculation & planning.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80&auto=format',
          points: [
            'Ducting & airflow management.',
            'Concealed AC integration.',
            'Low-noise systems.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&q=80&auto=format',
          points: [
            'Testing & commissioning.',
            'Maintenance & servicing.',
            'Energy compliance.'
          ]
        }
      ];
    }

    /* ========= ELECTRICAL WORKS ========= */
    if (type === 'electrical') {
      this.title = 'Electrical Works';
      this.rows = [
        {
          image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&auto=format',
          points: [
            'Complete electrical fit-outs.',
            'Power distribution systems.',
            'Low-voltage cabling.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=1200&q=80&auto=format',
          points: [
            'Architectural lighting systems.',
            'Smart lighting automation.',
            'Energy-efficient solutions.'
          ]
        },
        {
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format',
          points: [
            'Testing & safety compliance.',
            'Regulatory approvals.',
            'Ongoing maintenance.'
          ]
        }
      ];
    }
  }
}