import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render primary CTA links for Projects and Resume', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('.cta-row a')) as HTMLAnchorElement[];
    const linkTexts = links.map((link) => link.textContent?.trim() ?? '');

    expect(linkTexts.some((text) => text.includes('Explore Projects'))).toBeTrue();
    expect(linkTexts.some((text) => text.includes('View Resume'))).toBeTrue();
    expect(links.some((link) => link.getAttribute('href') === '/projects')).toBeTrue();
    expect(links.some((link) => link.getAttribute('href') === '/resume')).toBeTrue();
  });

  it('should render the availability status line', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const availability = compiled.querySelector('.availability');

    expect(availability?.textContent).toContain('Open to Full-Stack');
  });
});
