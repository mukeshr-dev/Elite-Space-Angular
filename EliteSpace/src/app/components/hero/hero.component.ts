import { Component } from '@angular/core';
import { ContactModalComponent } from "../contact-modal/contact-modal.component";

@Component({
  selector: 'app-hero',
  imports: [ContactModalComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {

  openContact(): void {
  document.getElementById('contactModal')?.classList.add('show');
}

}

