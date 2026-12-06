import { Localized } from '../core/language';
import { UI } from '../content/ui';

export interface ContactErrors {
  name?: Localized;
  email?: Localized;
  message?: Localized;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Mirrors the server rules, so the visitor gets the same answer before and after sending. */
export function validateContact(name: string, email: string, message: string): ContactErrors {
  const errors: ContactErrors = {};
  const n = name.trim().length;
  const m = message.trim().length;
  const e = email.trim();

  if (n < 2 || n > 100) {
    errors.name = UI.contact.nameInvalid;
  }
  if (e.length === 0 || e.length > 254 || !EMAIL.test(e)) {
    errors.email = UI.contact.emailInvalid;
  }
  if (m < 10 || m > 2000) {
    errors.message = UI.contact.messageInvalid;
  }

  return errors;
}
