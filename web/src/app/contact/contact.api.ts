import { HttpClient } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { CONTACT } from '../content/profile';

/** FormSubmit emails every message to this address. The address is confirmed once through the link FormSubmit sends to it. */
export const CONTACT_ENDPOINT = new InjectionToken<string>('CONTACT_ENDPOINT', {
  providedIn: 'root',
  factory: () => `https://formsubmit.co/ajax/${CONTACT.email}`,
});

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  /** Honeypot field. Real visitors never see it, so it must stay empty. */
  website: string;
}

interface FormSubmitReply {
  success: string | boolean;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactApi {
  private readonly http = inject(HttpClient);
  private readonly endpoint = inject(CONTACT_ENDPOINT);

  send(payload: ContactPayload): Observable<void> {
    if (payload.website) {
      return of(undefined);
    }

    const body = {
      name: payload.name,
      email: payload.email,
      message: payload.message,
      _subject: `Portfolio message from ${payload.name}`,
      _template: 'table',
      _captcha: 'false',
    };

    return this.http.post<FormSubmitReply>(this.endpoint, body, { headers: { Accept: 'application/json' } }).pipe(
      map((reply) => {
        if (String(reply?.success) !== 'true') {
          throw new Error(reply?.message ?? 'The message was not accepted.');
        }
      }),
    );
  }
}
