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

  it('should configure accessible labels and safe external attributes on social links', () => {
    const fixture = TestBed.createComponent(AppComponent);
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

    const emailLink = compiled.querySelector('#social-links a[href^="mailto:"]');
    expect(emailLink?.getAttribute('aria-label')).toBe('Email Evan Alexander');
  });
});
