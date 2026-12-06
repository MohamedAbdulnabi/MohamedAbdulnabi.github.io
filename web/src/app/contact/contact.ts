import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { UI } from '../content/ui';
import { LanguageService, Localized } from '../core/language';
import { ContactApi } from './contact.api';
import { validateContact } from './validation';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class ContactComponent {
  protected readonly lang = inject(LanguageService);
  protected readonly ui = UI.contact;
  private readonly api = inject(ContactApi);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');
  protected readonly website = signal('');
  protected readonly status = signal<Status>('idle');
  protected readonly failure = signal<Localized | null>(null);
  private readonly submitted = signal(false);

  protected readonly errors = computed(() => (this.submitted() ? validateContact(this.name(), this.email(), this.message()) : {}));

  protected valueOf(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected submit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);

    if (Object.keys(validateContact(this.name(), this.email(), this.message())).length > 0 || this.status() === 'sending') {
      return;
    }

    this.status.set('sending');
    this.failure.set(null);

    this.api
      .send({ name: this.name().trim(), email: this.email().trim(), message: this.message().trim(), website: this.website() })
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.name.set('');
          this.email.set('');
          this.message.set('');
          this.submitted.set(false);
        },
        error: (error: unknown) => {
          this.status.set('error');
          this.failure.set(error instanceof HttpErrorResponse && error.status === 429 ? this.ui.tooMany : this.ui.failed);
        },
      });
  }
}
