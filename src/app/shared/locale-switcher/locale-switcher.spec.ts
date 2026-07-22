import { DOCUMENT } from '@angular/common';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { LocaleSwitcher } from './locale-switcher';

describe('LocaleSwitcher navigation', () => {
  const assign = jasmine.createSpy('assign');
  const documentStub = {
    defaultView: {
      location: {
        pathname: '/es/experiences/wekiva-springs-paddle',
        search: '?source=featured',
        hash: '#booking',
        assign,
      },
    },
  };

  beforeEach(() => {
    assign.calls.reset();
    TestBed.configureTestingModule({
      providers: [
        { provide: DOCUMENT, useValue: documentStub },
        { provide: LOCALE_ID, useValue: 'es' },
      ],
    });
  });

  it('exposes English, Spanish, and Brazilian Portuguese locales', () => {
    const component = TestBed.runInInjectionContext(() => new LocaleSwitcher());

    expect(component.activeLocale).toBe('es');
    expect(component.locales.map(({ code, path }) => ({ code, path }))).toEqual([
      { code: 'en-US', path: '/en-US/' },
      { code: 'es', path: '/es/' },
      { code: 'pt', path: '/pt-BR/' },
    ]);
  });

  it('preserves the route, query, and fragment when changing locale', () => {
    const component = TestBed.runInInjectionContext(() => new LocaleSwitcher());
    const event = { target: { value: 'pt' } } as unknown as Event;

    component.changeLocale(event);

    expect(assign).toHaveBeenCalledOnceWith(
      '/pt-BR/experiences/wekiva-springs-paddle?source=featured#booking',
    );
  });
});

describe('LocaleSwitcher rendering', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocaleSwitcher],
      providers: [{ provide: LOCALE_ID, useValue: 'pt' }],
    }).compileComponents();
  });

  it('selects the active locale in the rendered control', () => {
    const fixture = TestBed.createComponent(LocaleSwitcher);
    fixture.detectChanges();

    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;

    expect(select.value).toBe('pt');
    expect(select.selectedOptions[0].textContent?.trim()).toBe('PT-BR');
  });
});
