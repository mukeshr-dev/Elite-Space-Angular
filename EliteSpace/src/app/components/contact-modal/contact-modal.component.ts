import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-modal',
  imports: [],
  templateUrl: './contact-modal.component.html',
  styleUrl: './contact-modal.component.css'
})
export class ContactModalComponent {

  openModal(): void {
    document.getElementById('contactModal')?.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  closeModal(): void {
    document.getElementById('contactModal')?.classList.remove('show');
    document.body.style.overflow = 'auto';
  }

  submitForm(): void {
    this.closeModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}


