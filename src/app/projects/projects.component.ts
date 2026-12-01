import { Component, HostListener } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { NgFor, NgIf } from '@angular/common';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectHighlight {
  lead: string;
  text: string;
}

export interface ProjectArchitecture {
  nodes: { title: string; detail: string }[];
  footer: string;
}

export interface Project {
  name: string;
  tagline: string;
  url: string;
  description: string;
  tech: string[];
  highlights?: ProjectHighlight[];
  architecture?: ProjectArchitecture;
  images?: ProjectImage[];
  showVisitLink?: boolean;
}

@Component({
  selector: 'projects-component',
  standalone: true,
  imports: [MatCardModule, NgFor, NgIf],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  activeImage: ProjectImage | null = null;
  expandedArch = new Set<string>();

  readonly projects: Project[] = [
    {
      name: 'ahprice',
      tagline: 'Live Multi-Runtime Auction-House Analytics & AI-Engineered Platform',
      url: 'https://ahprice.com',
      showVisitLink: true,
      description:
        'Live auction-house market analytics platform built across Python, Rust, Lua, and SQLite — engineered with a custom multi-agent AI workflow.',
      tech: [
        'Python',
        'Rust',
        'Lua',
        'SQLite',
        'Playwright',
        'Stripe API',
        'MCP',
        'Multi-Agent Systems',
      ],
      highlights: [
        {
          lead: 'Context-Engineered Codebase',
          text: '3-tier symbol-anchored index (139 files / 193 symbols) with deterministic Python drift validation.',
        },
        {
          lead: 'Cross-Harness AI Pipeline',
          text: 'Shared multi-agent specs, tiered model routing, and automated PR reviews across Claude, Cursor, Codex, and Gemini.',
        },
        {
          lead: 'Full-Stack Production',
          text: 'Stripe Embedded Checkout, Rust auth/MCP sidecar, Discord DM alerts, Lua mailbox panel, and Playwright E2E suite.',
        },
      ],
      architecture: {
        nodes: [
          { title: 'In-Game Lua Addon', detail: 'Scans · Tooltips · Mailbox' },
          { title: 'Desktop Sync Helper', detail: 'Win/macOS/Linux Bridge' },
          { title: 'Python HTTP & MCP', detail: 'Analytics & Agent Tools' },
          { title: 'Rust Auth Sidecar', detail: 'Signed API · Stripe Billing' },
          { title: 'SQLite WAL + Discord', detail: 'Time-Series & DM Alerts' },
        ],
        footer:
          'AI Context Layer: 3-Tier Symbol-Anchored Index (139 files / 193 symbols) · Deterministic Validator · Multi-Agent PR Review',
      },
      images: [
        {
          src: 'assets/projects/ahprice-landing.png',
          alt: 'ahprice landing page — live auction-house telemetry and in-game Lua tooltip & graph preview',
        },
        {
          src: 'assets/projects/ahprice-item-chart.png',
          alt: 'ahprice item analytics — True Value pricing, market signals, and interactive 1-day price history',
        },
      ],
    },
    {
      name: 'Pack Buddy',
      tagline: 'Backpacking Trip Planner',
      url: 'https://packbuddy.net',
      description:
        'Group backpacking planner that balances shared gear weight across hikers and exports clean packing lists.',
      tech: ['Angular', 'TypeScript', '.NET', 'SQL', 'Azure'],
      showVisitLink: true,
      highlights: [
        {
          lead: 'Fair Weight Distribution',
          text: 'Balances shared group gear across hikers by target base-weight and carrying capacity.',
        },
        {
          lead: 'Local-First + Cloud Sync',
          text: 'Instant zero-signup browser planning with optional .NET API & Azure SQL sync for shared trips.',
        },
      ],
      images: [
        {
          src: 'assets/projects/pack-buddy-landing.png',
          alt: 'Pack Buddy landing page — Fair pack weight for group backpacking',
        },
        {
          src: 'assets/projects/pack-buddy-trip.png',
          alt: 'Pack Buddy trip planner — gear inventory and pack breakdown',
        },
      ],
    },
    {
      name: 'evanjayalexander.com',
      tagline: 'Personal Portfolio',
      url: 'https://evanjayalexander.com',
      description:
        'This site — an Angular portfolio with home, about, projects, and resume sections, built with Angular Material and server-side rendering.',
      tech: ['Angular', 'TypeScript', 'SCSS', 'Angular Material'],
      showVisitLink: false,
    },
  ];

  toggleArchitecture(name: string): void {
    if (this.expandedArch.has(name)) {
      this.expandedArch.delete(name);
    } else {
      this.expandedArch.add(name);
    }
  }

  isArchitectureOpen(name: string): boolean {
    return this.expandedArch.has(name);
  }

  openLightbox(image: ProjectImage): void {
    this.activeImage = image;
  }

  closeLightbox(): void {
    this.activeImage = null;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeLightbox();
  }
}
