import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact';
import { CONTACT_ACCESS_KEY, CONTACT_ENDPOINT } from './contact.api';
import { validateContact } from './validation';

describe('validateContact', () => {
  it('accepts a normal message', () => {
    expect(validateContact('Sara', 'sara@example.com', 'Hello, I would like to talk.')).toEqual({});
  });

  it('rejects short names, bad emails and short or long messages', () => {
    expect(Object.keys(validateContact('S', 'sara', 'short'))).toEqual(['name', 'email', 'message']);
    expect(validateContact('Sara', 'sara@example.com', 'x'.repeat(2001)).message).toBeDefined();
    expect(validateContact('Sara', 'sara@example.com', '          short           ').message).toBeDefined();
  });
});

describe('ContactComponent', () => {
  const ENDPOINT = 'https://forms.example/submit';
  let http: HttpTestingController;

  function setup() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), { provide: CONTACT_ENDPOINT, useValue: ENDPOINT }, { provide: CONTACT_ACCESS_KEY, useValue: 'test-key' }] });
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  function type(root: HTMLElement, selector: string, value: string) {
    const el = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
    el.value = value;
    el.dispatchEvent(new Event('input'));
  }

  function fill(root: HTMLElement) {
    type(root, 'input[name="name"]', 'Sara');
    type(root, 'input[name="email"]', 'sara@example.com');
    type(root, 'textarea[name="message"]', 'Hello, I would like to talk about a project.');
  }

  afterEach(() => http.verify());

  it('shows errors and sends nothing when the form is invalid', () => {
    const { fixture, root } = setup();

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(root.querySelectorAll('.error').length).toBe(3);
    http.expectNone(ENDPOINT);
  });

  it('posts the trimmed values to the form service and shows the success notice', () => {
    const { fixture, root } = setup();
    fill(root);
    type(root, 'input[name="name"]', '  Sara  ');
    fixture.detectChanges();

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    const request = http.expectOne(ENDPOINT);
    expect(request.request.method).toBe('POST');
    expect(request.request.headers.get('Accept')).toBe('application/json');
    expect(request.request.body).toEqual({
      access_key: 'test-key',
      name: 'Sara',
      email: 'sara@example.com',
      message: 'Hello, I would like to talk about a project.',
      subject: 'Portfolio message from Sara',
      from_name: 'Portfolio',
    });

    request.flush({ success: true });
    fixture.detectChanges();

    expect(root.querySelector('.notice.ok')).not.toBeNull();
    expect(root.querySelector<HTMLInputElement>('input[name="name"]')!.value).toBe('');
  });

  it('tells the visitor when the server rate-limits them', () => {
    const { fixture, root } = setup();
    fill(root);

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    http.expectOne(ENDPOINT).flush(null, { status: 429, statusText: 'Too Many Requests' });
    fixture.detectChanges();

    expect(root.querySelector('.notice.bad')?.textContent).toContain('Too many messages');
  });

  it('shows an error when the form service refuses the message', () => {
    const { fixture, root } = setup();
    fill(root);

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    http.expectOne(ENDPOINT).flush({ success: false, message: 'Invalid access key.' });
    fixture.detectChanges();

    expect(root.querySelector('.notice.bad')?.textContent).toContain('could not be sent');
  });

  it('pretends to succeed for bots that fill the hidden field, without sending anything', () => {
    const { fixture, root } = setup();
    fill(root);
    type(root, 'input[name="website"]', 'spam.example');
    fixture.detectChanges();

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    http.expectNone(ENDPOINT);
    expect(root.querySelector('.notice.ok')).not.toBeNull();
  });

  it('shows a generic error for any other failure', () => {
    const { fixture, root } = setup();
    fill(root);

    root.querySelector('form')!.dispatchEvent(new Event('submit'));
    http.expectOne(ENDPOINT).flush(null, { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();

    expect(root.querySelector('.notice.bad')?.textContent).toContain('could not be sent');
  });
});
