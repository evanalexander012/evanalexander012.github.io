import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'evanjayalexander.com' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('evanjayalexander.com');
  });

  it('should render all four primary navigation links and landmarks', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('nav[aria-label="Primary navigation"]')).toBeTruthy();
    expect(compiled.querySelector('main#body')).toBeTruthy();
    expect(compiled.querySelector('footer#footer')).toBeTruthy();

    const navLinks = Array.from(compiled.querySelectorAll('header nav a')).map((el) =>
      el.textContent?.trim(),
    );
    expect(navLinks).toEqual(['Home', 'About', 'Projects', 'Resume']);
  });

  it('should configure accessible labels and safe external attributes on social links and copy email button', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const externalLinks = Array.from(
      compiled.querySelectorAll('#social-links a[target="_blank"]'),
    ) as HTMLAnchorElement[];
    expect(externalLinks.length).toBe(2);
    for (const link of externalLinks) {
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')?.trim().length).toBeGreaterThan(0);
    }

    expect(compiled.querySelector('#social-links a[href^="mailto:"]')).toBeNull();

    const copyButton = compiled.querySelector(
      '#social-links button[aria-label="Copy email address"]',
    ) as HTMLButtonElement | null;
    expect(copyButton).toBeTruthy();

    const copySpy = spyOn(app, 'copyEmail').and.callThrough();
    copyButton?.click();
    expect(copySpy).toHaveBeenCalled();

    await copySpy.calls.mostRecent().returnValue;
    fixture.detectChanges();

    expect(compiled.querySelector('.copy-toast')?.textContent?.trim()).toBe('Email copied!');
    fixture.destroy();
  });

  it('should render ambient cursor layers and update CSS variables on pointermove', () => {
    const originalMatchMedia = window.matchMedia.bind(window);
    spyOn(window, 'matchMedia').and.callFake((query: string): MediaQueryList => {
      if (query.includes('prefers-reduced-motion')) {
        return {
          matches: false,
          media: query,
          onchange: null,
          addListener: () => {},
          removeListener: () => {},
          addEventListener: () => {},
          removeEventListener: () => {},
          dispatchEvent: () => false,
        } as MediaQueryList;
      }
      return originalMatchMedia(query);
    });

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const cursorGlow = compiled.querySelector('.cursor-glow') as HTMLDivElement | null;
    const cursorDots = compiled.querySelector('.cursor-dots') as HTMLDivElement | null;

    expect(cursorGlow).toBeTruthy();
    expect(cursorDots).toBeTruthy();
    expect(cursorGlow?.getAttribute('aria-hidden')).toBe('true');
    expect(cursorDots?.getAttribute('aria-hidden')).toBe('true');

    expect(() => {
      window.dispatchEvent(
        new PointerEvent('pointermove', {
          clientX: 240,
          clientY: 180,
          pointerType: 'mouse',
        }),
      );
    }).not.toThrow();

    expect(cursorGlow?.classList.contains('active')).toBeTrue();
    expect(cursorDots?.classList.contains('active')).toBeTrue();
    expect(cursorGlow?.style.getPropertyValue('--mx')).toBe('240.0px');
    expect(cursorGlow?.style.getPropertyValue('--my')).toBe('180.0px');
    expect(cursorDots?.style.getPropertyValue('--mx')).toBe('240.0px');
    expect(cursorDots?.style.getPropertyValue('--my')).toBe('180.0px');

    document.dispatchEvent(new PointerEvent('pointerleave'));
    expect(cursorGlow?.classList.contains('active')).toBeFalse();
    expect(cursorDots?.classList.contains('active')).toBeFalse();

    fixture.destroy();
  });
});
