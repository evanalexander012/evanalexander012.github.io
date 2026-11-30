import { Injectable } from '@angular/core';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Tab,
  TabStopPosition,
  TabStopType,
  TextRun,
} from 'docx';
import { saveAs } from 'file-saver';
import { RESUME, ResumeJob, ResumeProject, ResumeRole } from './resume.data';

@Injectable({ providedIn: 'root' })
export class ResumeDocxService {
  async download(): Promise<void> {
    const doc = this.buildDocument();
    const blob = await Packer.toBlob(doc);
    saveAs(blob, 'Evan-Alexander-Resume.docx');
  }

  private buildDocument(): Document {
    const { contact } = RESUME;
    const contactLine = [
      contact.location,
      contact.phone,
      contact.email,
      contact.website,
    ]
      .filter(Boolean)
      .join(' | ');

    const children: Paragraph[] = [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({
            text: RESUME.name,
            bold: true,
            size: 32,
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: RESUME.title, size: 22 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: contactLine, size: 20 })],
      }),
      this.sectionHeading('Professional Summary'),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: RESUME.summary, size: 20 })],
      }),
      this.sectionHeading('Technical Skills'),
      ...RESUME.skills.map(
        (category) =>
          new Paragraph({
            children: [
              new TextRun({ text: `${category.label}: `, bold: true, size: 20 }),
              new TextRun({ text: category.items, size: 20 }),
            ],
          }),
      ),
      new Paragraph({ spacing: { after: 120 }, children: [] }),
      this.sectionHeading('Professional Experience'),
      ...RESUME.experience.flatMap((job) => this.buildJobParagraphs(job)),
      this.sectionHeading('Projects'),
      ...RESUME.projects.flatMap((project) =>
        this.buildProjectParagraphs(project),
      ),
      this.sectionHeading('Education'),
      this.rightAlignedRow(
        [
          new TextRun({ text: RESUME.education.school, bold: true, size: 20 }),
          new TextRun({ text: ` | ${RESUME.education.location}`, size: 20 }),
        ],
        RESUME.education.date,
      ),
      new Paragraph({
        spacing: { after: 120 },
        children: [
          new TextRun({
            text: `${RESUME.education.degree} · ${RESUME.education.minor}`,
            size: 20,
          }),
        ],
      }),
      this.sectionHeading('Certifications'),
      ...RESUME.certifications.map(
        (cert) =>
          new Paragraph({
            children: [
              new TextRun({ text: cert.name, bold: true, size: 20 }),
              new TextRun({ text: ` – ${cert.issuer}`, size: 20 }),
            ],
          }),
      ),
    ];

    return new Document({
      sections: [{ children }],
    });
  }

  private buildJobParagraphs(job: ResumeJob): Paragraph[] {
    return [
      this.employerHeader(job.employer, job.location),
      ...job.roles.flatMap((role) => this.buildRoleParagraphs(role)),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
    ];
  }

  private buildRoleParagraphs(role: ResumeRole): Paragraph[] {
    const bullets = role.bullets ?? [];
    return [
      this.rightAlignedRow(
        [new TextRun({ text: role.title, italics: true, size: 20 })],
        role.dates,
        bullets.length === 0 ? { before: 40 } : undefined,
      ),
      ...bullets.map(
        (bullet) =>
          new Paragraph({
            bullet: { level: 0 },
            children: [new TextRun({ text: bullet, size: 20 })],
          }),
      ),
    ];
  }

  private buildProjectParagraphs(project: ResumeProject): Paragraph[] {
    const bullets = project.bullets ?? [];
    return [
      this.projectHeader(project),
      new Paragraph({
        spacing: { after: 60 },
        children: [
          new TextRun({
            text: project.description,
            italics: true,
            size: 20,
          }),
        ],
      }),
      ...bullets.map(
        (b) =>
          new Paragraph({
            bullet: { level: 0 },
            children: [
              new TextRun({ text: `${b.lead}: `, bold: true, size: 20 }),
              new TextRun({ text: b.text, size: 20 }),
            ],
          }),
      ),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
    ];
  }

  private sectionHeading(text: string): Paragraph {
    return new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 160, after: 80 },
      border: {
        bottom: {
          color: '000000',
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
      children: [
        new TextRun({
          text: text.toUpperCase(),
          bold: true,
          size: 22,
        }),
      ],
    });
  }

  private employerHeader(employer: string, location: string): Paragraph {
    return new Paragraph({
      children: [
        new TextRun({ text: employer, bold: true, size: 20 }),
        new TextRun({ text: ` | ${location}`, size: 20 }),
      ],
    });
  }

  private projectHeader(project: ResumeProject): Paragraph {
    return this.rightAlignedRow(
      [
        new TextRun({ text: project.name, bold: true, size: 20 }),
        new TextRun({
          text: ` | ${project.url.replace('https://', '')}`,
          size: 20,
        }),
      ],
      project.tech,
    );
  }

  private rightAlignedRow(
    leftRuns: TextRun[],
    rightText: string,
    spacing?: { before?: number; after?: number },
  ): Paragraph {
    return new Paragraph({
      spacing,
      tabStops: [
        {
          type: TabStopType.RIGHT,
          position: TabStopPosition.MAX,
        },
      ],
      children: [
        ...leftRuns,
        new TextRun({ children: [new Tab()] }),
        new TextRun({ text: rightText, size: 20 }),
      ],
    });
  }
}
