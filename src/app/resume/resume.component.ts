import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ResumeDocxService } from './resume-docx.service';
import { RESUME } from './resume.data';

@Component({
  selector: 'resume-component',
  standalone: true,
  imports: [NgFor, NgIf, MatButtonModule],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.scss',
})
export class ResumeComponent {
  readonly resume = RESUME;
  readonly pdfUrl = 'assets/Evan_Alexander_Resume.pdf';

  constructor(private readonly resumeDocxService: ResumeDocxService) {}

  projectDisplayUrl(url: string): string {
    return url.replace('https://', '');
  }

  downloadResume(): void {
    void this.resumeDocxService.download();
  }
}
