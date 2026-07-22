import { Component, DOCUMENT, inject, LOCALE_ID } from '@angular/core';

interface LocaleOption {
  readonly code: 'en-US' | 'es' | 'pt';
  readonly label: string;
  readonly path: string;
}

@Component({
  selector: 'app-locale-switcher',
  template: `
    <label class="locale-switcher">
      <span class="sr-only" i18n="@@localeSwitcherLabel">Language</span>
      <span aria-hidden="true">◎</span>
      <select
        [value]="activeLocale"
        (change)="changeLocale($event)"
        aria-label="Select language"
        i18n-aria-label="@@localeSwitcherAriaLabel"
      >
        @for (locale of locales; track locale.code) {
          <option [value]="locale.code" [selected]="locale.code === activeLocale">
            {{ locale.label }}
          </option>
        }
      </select>
    </label>
  `,
})
export class LocaleSwitcher {
  private readonly document = inject(DOCUMENT);
  readonly activeLocale = inject(LOCALE_ID);
  readonly locales: readonly LocaleOption[] = [
    { code: 'en-US', label: 'EN', path: '/en-US/' },
    { code: 'es', label: 'ES', path: '/es/' },
    { code: 'pt', label: 'PT-BR', path: '/pt-BR/' },
  ];

  changeLocale(event: Event): void {
    const localeCode = (event.target as HTMLSelectElement).value;
    const target = this.locales.find((locale) => locale.code === localeCode);
    if (target && target.code !== this.activeLocale) {
      const location = this.document.defaultView?.location;
      if (!location) {
        return;
      }

      const route = location.pathname.replace(/^\/(?:en-US|es|pt-BR)(?=\/|$)/, '') || '/';
      const localeRoot = target.path.replace(/\/$/, '');
      location.assign(`${localeRoot}${route}${location.search}${location.hash}`);
    }
  }
}
