import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  name    = '';
  email   = '';
  subject = '';
  message = '';
  sent    = signal(false);

  onSubmit() {
    /* Compose a mailto URI so no server is needed and no data leaves the browser
       without the user explicitly opening their mail client. */
    const body = encodeURIComponent(
      `From: ${this.name} <${this.email}>\n\n${this.message}`
    );
    const sub  = encodeURIComponent(this.subject || 'Portfolio contact');
    window.location.href =
      `mailto:thenandinibhardwaj@gmail.com?subject=${sub}&body=${body}`;
    this.sent.set(true);
  }
}
