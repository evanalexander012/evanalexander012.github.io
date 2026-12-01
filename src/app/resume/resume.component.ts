import { isPlatformBrowser, NgFor, NgIf } from '@angular/common';
import { Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { ResumeDocxService } from './resume-docx.service';
import { RESUME } from './resume.data';

@Component({
  selector: 'resume-component',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss',
})
export class ResumeComponent implements OnDestroy {
  readonly resume = RESUME;
  readonly pdfUrl = 'assets/Evan_Alexander_Resume.pdf';
  emailCopied = false;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly resumeDocxService: ResumeDocxService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {}

  projectDisplayUrl(url: string): string {
    return url.replace('https://', '');
  }

  downloadResume(): void {
    void this.resumeDocxService.download();
  }

  async copyEmail(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      await navigator.clipboard?.writeText(this.resume.contact.email);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }

    this.emailCopied = true;
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.emailCopied = false;
      this.copyTimer = null;
    }, 2500);
  }

  ngOnDestroy(): void {
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }
}
