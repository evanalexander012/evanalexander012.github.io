import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let component: ProjectsComponent;
  let fixture: ComponentFixture<ProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should list ahprice first with public-safe details, 3 highlights, and 2 screenshots without a stat strip', () => {
    expect(component.projects.length).toBe(3);

    const lead = component.projects[0];
    expect(lead.name).toBe('ahprice');
    expect(lead.url).toBe('https://ahprice.com');
    expect(lead.showVisitLink).toBeTrue();
    expect(lead.tech.length).toBe(8);
    expect(lead.highlights?.length).toBe(3);
    expect(lead.architecture?.nodes.length).toBe(5);
    expect(lead.images?.length).toBe(2);

    const serializedLead = JSON.stringify(lead).toLowerCase();
    expect(serializedLead).not.toContain('github.com');

    const cards: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('.project-card');
    expect(cards.length).toBe(3);

    const firstCard = cards[0];
    expect(firstCard.textContent).toContain('ahprice');
    expect(firstCard.textContent?.toLowerCase()).not.toContain('github.com');
    const links = Array.from(firstCard.querySelectorAll('a'));
    expect(links.some((a) => a.href.toLowerCase().includes('github'))).toBeFalse();
    expect(firstCard.querySelector('.visit-pill')).toBeTruthy();
    expect(firstCard.querySelectorAll('.tech-chip').length).toBe(8);
    expect(firstCard.querySelector('.stat-grid')).toBeNull();
    expect(firstCard.querySelectorAll('.highlights li').length).toBe(3);

    const packBuddy = component.projects[1];
    expect(packBuddy.name).toBe('Pack Buddy');
    expect(packBuddy.highlights?.length).toBe(2);
    expect(cards[1].querySelectorAll('.highlights li').length).toBe(2);

    expect(component.projects[2].name).toBe('evanjayalexander.com');
  });

  it('should keep system architecture hidden by default and toggle on .arch-toggle click', () => {
    const firstCard: HTMLElement = fixture.nativeElement.querySelector('.project-card');
    const toggle = firstCard.querySelector('.arch-toggle') as HTMLButtonElement;

    expect(toggle).toBeTruthy();
    expect(component.isArchitectureOpen('ahprice')).toBeFalse();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.textContent).toContain('View system architecture');
    expect(firstCard.querySelector('.arch-box')).toBeNull();

    toggle.click();
    fixture.detectChanges();

    expect(component.isArchitectureOpen('ahprice')).toBeTrue();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.textContent).toContain('Hide system architecture');

    const archBox = firstCard.querySelector('.arch-box');
    expect(archBox).toBeTruthy();
    expect(archBox?.querySelectorAll('.arch-node').length).toBe(5);
    expect(archBox?.querySelectorAll('.arch-arrow').length).toBe(4);
    expect(archBox?.querySelector('.arch-footer')?.textContent).toContain('AI Context Layer');

    toggle.click();
    fixture.detectChanges();

    expect(component.isArchitectureOpen('ahprice')).toBeFalse();
    expect(firstCard.querySelector('.arch-box')).toBeNull();
  });

  it('should open lightbox on screenshot click and close on closeLightbox() or Escape key', () => {
    const nativeEl: HTMLElement = fixture.nativeElement;
    expect(nativeEl.querySelector('.lightbox-backdrop')).toBeNull();

    const trigger = nativeEl.querySelector('.screenshot-trigger') as HTMLButtonElement;
    expect(trigger).toBeTruthy();
    trigger.click();
    fixture.detectChanges();

    expect(component.activeImage).toEqual(component.projects[0].images![0]);
    const backdrop = nativeEl.querySelector('.lightbox-backdrop');
    expect(backdrop).toBeTruthy();
    expect(backdrop?.querySelector('img')?.getAttribute('src')).toBe(
      'assets/projects/ahprice-landing.png'
    );

    component.closeLightbox();
    fixture.detectChanges();
    expect(component.activeImage).toBeNull();
    expect(nativeEl.querySelector('.lightbox-backdrop')).toBeNull();

    trigger.click();
    fixture.detectChanges();
    expect(component.activeImage).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(component.activeImage).toBeNull();
    expect(nativeEl.querySelector('.lightbox-backdrop')).toBeNull();
  });
});
