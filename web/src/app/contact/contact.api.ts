import { HttpClient } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';

/** Web3Forms emails every message to the address this public access key was created for. */
export const WEB3FORMS_ACCESS_KEY = '9b3e71a9-e4bd-4e34-84cb-db8e75833b97';

export const CONTACT_ENDPOINT = new InjectionToken<string>('CONTACT_ENDPOINT', {
  providedIn: 'root',
  factory: () => 'https://api.web3forms.com/submit',
});

export const CONTACT_ACCESS_KEY = new InjectionToken<string>('CONTACT_ACCESS_KEY', {
  providedIn: 'root',
  factory: () => WEB3FORMS_ACCESS_KEY,
});

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  /** Honeypot field. Real visitors never see it, so it must stay empty. */
  website: string;
}

interface Web3FormsReply {
  success: string | boolean;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactApi {
  private readonly http = inject(HttpClient);
  private readonly endpoint = inject(CONTACT_ENDPOINT);
  private readonly accessKey = inject(CONTACT_ACCESS_KEY);

  send(payload: ContactPayload): Observable<void> {
    if (payload.website) {
      return of(undefined);
    }

    const body = {
      access_key: this.accessKey,
      name: payload.name,
      email: payload.email,
      message: payload.message,
      subject: `Portfolio message from ${payload.name}`,
      from_name: 'Portfolio',
    };

    return this.http.post<Web3FormsReply>(this.endpoint, body, { headers: { Accept: 'application/json' } }).pipe(
      map((reply) => {
        if (String(reply?.success) !== 'true') {
          throw new Error(reply?.message ?? 'The message was not accepted.');
        }
      }),
    );
  }
}
