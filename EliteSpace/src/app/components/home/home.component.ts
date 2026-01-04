import { Component, OnInit } from '@angular/core';
import { AboutComponent } from "../about/about.component";
import { ServicesComponent } from "../services/services.component";
import { PortfolioComponent } from "../portfolio/portfolio.component";
import { ContactComponent } from "../contact/contact.component";
import { HeroComponent } from "../hero/hero.component";
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServicePairComponent } from "../service-pair/service-pair.component";
import { ClientsComponent } from "../clients/clients.component";
@Component({
  selector: 'app-home',
  imports: [CommonModule, AboutComponent, ServicesComponent, PortfolioComponent, ContactComponent, HeroComponent, ServicePairComponent, ClientsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  activeSection: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.activeSection = params.get('name'); // null for home
  });
}
}