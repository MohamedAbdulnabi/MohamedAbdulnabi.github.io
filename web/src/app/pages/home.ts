import { Component, OnDestroy, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ABOUT_PHOTO,
  ABOUT_PHOTO_ALT,
  ABOUT_TEXT,
  CONTACT,
  EDUCATION,
  PROFILE,
  PROJECTS,
  ProjectKind,
  ROLES,
  SERVICES,
  SKILL_GROUPS,
  WORK_TIMELINE,
} from '../content/profile';
import { UI } from '../content/ui';
import { ContactComponent } from '../contact/contact';
import { LanguageService } from '../core/language';
import { RevealDirective } from '../core/reveal';
import { ScrollSpy } from '../core/scrollspy';
import { SocialLinksComponent } from '../shell/social-links';
import { HeroComponent } from './hero';
import { ProjectCardComponent } from './project-card';

type Filter = 'all' | ProjectKind;

export const HOME_SECTIONS = ['home', 'about', 'services', 'skills', 'projects', 'experience', 'contact'] as const;

@Component({
  selector: 'app-home',
  imports: [RouterLink, HeroComponent, ProjectCardComponent, ContactComponent, RevealDirective, SocialLinksComponent],
  template: `
    <app-hero />

    <div class="marquee" aria-hidden="true" dir="ltr">
      <div class="marquee-track">
        @for (copy of [0, 1]; track copy) {
          <ul class="marquee-group">
            @for (item of techs; track item) {
              <li>{{ item }}</li>
            }
          </ul>
        }
      </div>
    </div>

    <section id="about" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.about.eyebrow) }}</p>
      <h2>{{ lang.t(ui.about.title) }}</h2>
      <div class="about" [class.with-photo]="aboutPhoto">
        @if (aboutPhoto; as photo) {
          <img class="about-photo" [src]="photo" [alt]="lang.t(aboutPhotoAlt)" width="800" height="1000" loading="lazy" />
        }
        <div class="about-text">
          @for (paragraph of aboutText; track paragraph.en) {
            <p>{{ lang.t(paragraph) }}</p>
          }
          <div class="education">
            <h3>{{ lang.t(ui.about.education) }}</h3>
            <p>
              <strong>{{ lang.t(education.degree) }}</strong>, {{ lang.t(education.school) }}
              <span class="year">{{ education.year }}</span>
            </p>
          </div>
          <div class="actions">
            <a class="btn primary" routerLink="/" fragment="contact">{{ lang.t(ui.about.talk) }}</a>
          </div>
        </div>
      </div>
    </section>

    <section id="services" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.services.eyebrow) }}</p>
      <h2>{{ lang.t(ui.services.title) }}</h2>
      <div class="grid three">
        @for (service of services; track service.title.en) {
          <article class="card service">
            <h3>{{ lang.t(service.title) }}</h3>
            <p>{{ lang.t(service.text) }}</p>
            <ul class="points">
              @for (point of service.points; track point.en) {
                <li>{{ lang.t(point) }}</li>
              }
            </ul>
          </article>
        }
      </div>
    </section>

    <section id="skills" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.skills.eyebrow) }}</p>
      <h2>{{ lang.t(ui.skills.title) }}</h2>
      <div class="grid">
        @for (group of skillGroups; track group.items[0]) {
          <div class="card">
            <h3>
              {{ lang.t(group.title) }}
              <span class="count">{{ group.items.length < 10 ? '0' : '' }}{{ group.items.length }}</span>
            </h3>
            <ul class="chips">
              @for (item of group.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </section>

    <section id="projects" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.projects.eyebrow) }}</p>
      <h2>{{ lang.t(ui.projects.title) }}</h2>

      <div class="tabs" role="group" [attr.aria-label]="lang.t(ui.projects.filter)">
        @for (option of filters; track option.key) {
          <button type="button" class="tab" [class.on]="filter() === option.key" [attr.aria-pressed]="filter() === option.key" (click)="filter.set(option.key)">
            {{ lang.t(option.label) }}
          </button>
        }
      </div>

      @if (filter() === 'work') {
        <p class="note">{{ lang.t(ui.projects.workNote) }}</p>
      } @else if (filter() === 'open') {
        <p class="note">{{ lang.t(ui.projects.openNote) }}</p>
      }

      <div class="grid" data-group="projects">
        @for (project of visible(); track project.slug) {
          <app-project-card [project]="project" />
        }
      </div>
    </section>

    <section id="experience" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.experience.eyebrow) }}</p>
      <h2>{{ lang.t(ui.experience.title) }}</h2>
      <ul class="roles">
        @for (role of roles; track role.org) {
          <li class="card role">
            <p class="period">{{ lang.t(role.period) }}</p>
            <h3>{{ lang.t(role.title) }}, {{ role.org }}</h3>
            <p>{{ lang.t(role.note) }}</p>
          </li>
        }
      </ul>

      <h3 class="timeline-title">{{ lang.t(ui.experience.timeline) }}</h3>
      <ol class="timeline">
        @for (entry of timeline; track entry.period.en + entry.text.en) {
          <li>
            <span class="when">{{ lang.t(entry.period) }}</span>
            <span>{{ lang.t(entry.text) }}</span>
          </li>
        }
      </ol>
    </section>

    <section id="contact" class="section container" reveal>
      <p class="eyebrow">{{ lang.t(ui.contact.eyebrow) }}</p>
      <h2>{{ lang.t(ui.contact.heading) }}</h2>
      <p class="lead">{{ lang.t(ui.contact.intro) }}</p>
      <div class="direct">
        <p class="note">{{ lang.t(ui.contact.direct) }} · <a [href]="'mailto:' + contact.email">{{ contact.email }}</a></p>
        <app-social-links [tipsUp]="true" />
      </div>
      <app-contact />
    </section>
  `,
})
export class HomeComponent implements OnDestroy {
  protected readonly lang = inject(LanguageService);
  private readonly spy = inject(ScrollSpy);

  protected readonly ui = UI;
  protected readonly profile = PROFILE;
  protected readonly contact = CONTACT;
  protected readonly aboutPhoto = ABOUT_PHOTO;
  protected readonly aboutPhotoAlt = ABOUT_PHOTO_ALT;
  protected readonly aboutText = ABOUT_TEXT;
  protected readonly education = EDUCATION;
  protected readonly services = SERVICES;
  protected readonly skillGroups = SKILL_GROUPS;
  /** Every skill once, for the moving strip under the hero. */
  protected readonly techs = SKILL_GROUPS.flatMap((group) => group.items);
  protected readonly roles = ROLES;
  protected readonly timeline = WORK_TIMELINE;

  protected readonly filters = [
    { key: 'all', label: UI.projects.all },
    { key: 'work', label: UI.projects.work },
    { key: 'open', label: UI.projects.open },
  ] as const;

  protected readonly filter = signal<Filter>('all');
  protected readonly visible = computed(() => PROJECTS.filter((p) => this.filter() === 'all' || p.kind === this.filter()));

  constructor() {
    afterNextRender(() => this.spy.observe(HOME_SECTIONS));
  }

  ngOnDestroy(): void {
    this.spy.disconnect();
  }
}
