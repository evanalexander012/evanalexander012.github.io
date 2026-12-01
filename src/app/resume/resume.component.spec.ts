import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Packer } from 'docx';
import { ResumeDocxService } from './resume-docx.service';
import { ResumeComponent } from './resume.component';
import { RESUME } from './resume.data';

describe('ResumeComponent', () => {
  let component: ResumeComponent;
  let fixture: ComponentFixture<ResumeComponent>;
  let resumeDocxService: jasmine.SpyObj<ResumeDocxService>;

  beforeEach(async () => {
    resumeDocxService = jasmine.createSpyObj('ResumeDocxService', ['download']);
    resumeDocxService.download.and.returnValue(Promise.resolve());

    await TestBed.configureTestingModule({
      imports: [ResumeComponent],
      providers: [
        { provide: ResumeDocxService, useValue: resumeDocxService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ResumeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should omit the phone number from rendered text and resume data', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).not.toContain('634-0315');
    expect(RESUME.contact.phone).toBeUndefined();
  });

  it('should render both PDF download link and DOCX download button', () => {
    const host = fixture.nativeElement as HTMLElement;
    const pdfLink = host.querySelector(
      'a[href="assets/Evan_Alexander_Resume.pdf"]',
    ) as HTMLAnchorElement | null;
    const docxBtn = host.querySelector('.download-row button');

    expect(pdfLink).toBeTruthy();
    expect(pdfLink?.getAttribute('download')).toBe('Evan_Alexander_Resume.pdf');
    expect(pdfLink?.textContent).toContain('PDF');
    expect(docxBtn?.textContent).toContain('DOCX');
  });

  it('should render all 5 skill categories, experience roles, and ahprice project bullets', () => {
    const text = fixture.nativeElement.textContent as string;

    for (const label of [
      'Languages',
      'Frameworks & Libraries',
      'AI & Context Engineering',
      'Tools & Platforms',
      'Methodologies',
    ]) {
      expect(text).toContain(label);
    }

    expect(text).toContain('Crowe Advisory LLC');
    expect(text).toContain('Product Engineer II');
    expect(text).toContain('Software Engineering Intern');
    expect(text).toContain('ahprice');

    for (const lead of [
      '3-Tier Codebase Workflow Index',
      'Deterministic Index Compiler & Drift Governance',
      'Cross-Harness Multi-Agent Pipeline & Model Routing',
      'Reusable Agent Skills & Automated PR Review',
      'Full-Stack Systems & Regression Automation',
    ]) {
      expect(text).toContain(lead);
    }
  });

  it('should call download on ResumeDocxService when downloadResume is triggered', () => {
    const docxBtn = fixture.nativeElement.querySelector(
      '.download-row button',
    ) as HTMLButtonElement;
    docxBtn.click();
    expect(resumeDocxService.download).toHaveBeenCalled();
  });

  it('should copy email and display "Email copied!" toast when clicking the email address', async () => {
    const copySpy = spyOn(component, 'copyEmail').and.callThrough();
    const writeTextSpy = jasmine
      .createSpy('writeText')
      .and.returnValue(Promise.resolve());
    const ownClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextSpy },
      configurable: true,
    });

    try {
      const emailBtn = fixture.nativeElement.querySelector(
        '.email-copy-link',
      ) as HTMLButtonElement | null;
      expect(emailBtn).toBeTruthy();
      expect(emailBtn?.textContent?.trim()).toBe(RESUME.contact.email);
      expect(fixture.nativeElement.querySelector('.copy-toast')).toBeNull();

      emailBtn!.click();
      expect(copySpy).toHaveBeenCalled();

      await copySpy.calls.mostRecent().returnValue;
      fixture.detectChanges();

      expect(writeTextSpy).toHaveBeenCalledWith(RESUME.contact.email);
      const toast = fixture.nativeElement.querySelector('.copy-toast');
      expect(toast).toBeTruthy();
      expect(toast?.textContent?.trim()).toBe('Email copied!');
    } finally {
      if (ownClipboard) {
        Object.defineProperty(navigator, 'clipboard', ownClipboard);
      } else {
        delete (navigator as unknown as Record<string, unknown>)['clipboard'];
      }
    }
  });
});

describe('ResumeDocxService', () => {
  it('should build a valid docx Document from RESUME data', async () => {
    const service = new ResumeDocxService();
    const doc = (service as unknown as { buildDocument: () => unknown }).buildDocument();
    expect(doc).toBeTruthy();

    const blob = await Packer.toBlob(doc as Parameters<typeof Packer.toBlob>[0]);
    expect(blob.size).toBeGreaterThan(0);
  });
});
