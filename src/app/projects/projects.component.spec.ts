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

  it('should list ahprice first with public-safe details, highlights, and 2 screenshots', () => {
    expect(component.projects.length).toBe(3);

    const lead = component.projects[0];
    expect(lead.name).toBe('ahprice');
    expect(lead.url).toBe('https://ahprice.com');
    expect(lead.showVisitLink).toBeTrue();
    expect(lead.tech.length).toBe(8);
    expect(lead.highlights?.length).toBe(4);
    expect(lead.images?.length).toBe(2);

    const serializedLead = JSON.stringify(lead).toLowerCase();
    expect(serializedLead).not.toContain('github.com');

    const firstCard: HTMLElement = fixture.nativeElement.querySelector('.project-card');
    expect(firstCard.textContent).toContain('ahprice');
    expect(firstCard.textContent?.toLowerCase()).not.toContain('github.com');
    const links = Array.from(firstCard.querySelectorAll('a'));
    expect(links.some((a) => a.href.toLowerCase().includes('github'))).toBeFalse();
    expect(firstCard.querySelectorAll('.tech-chip').length).toBe(8);
    expect(firstCard.querySelectorAll('.highlights li').length).toBe(4);

    expect(component.projects[1].name).toBe('Pack Buddy');
    expect(component.projects[2].name).toBe('evanjayalexander.com');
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
