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

export interface Project {
  name: string;
  tagline: string;
  url: string;
  description: string;
  tech: string[];
  highlights?: ProjectHighlight[];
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

  readonly projects: Project[] = [
    {
      name: 'ahprice',
      tagline: 'Live Multi-Runtime Auction-House Analytics & AI-Engineered Platform',
      url: 'https://ahprice.com',
      showVisitLink: true,
      description:
        'Live multi-runtime gaming auction-house market analytics and pricing platform spanning a Python HTTP/MCP server, Rust auth/entitlements sidecar, desktop sync helper, SQLite WAL databases, and an in-game Lua addon — engineered with a custom cross-harness context-engineering and multi-agent development workflow.',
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
          lead: '3-Tier Codebase Workflow Index',
          text: 'Symbol-anchored, token-bounded Markdown index (Tier 0 router, 7 domain maps, 28 execution-spine cards across 139 files and 193 symbols) cutting agent discovery overhead from 15k–40k to <2,000 tokens per lookup.',
        },
        {
          lead: 'Deterministic Index Compiler & Drift Governance',
          text: 'Pure Python 3 stdlib compiler/validator (<0.5s, zero deps) generating a reverse-lookup manifest with ±25-line anchor tolerances, git-diff staleness checks, and self-test release gating.',
        },
        {
          lead: 'Cross-Harness Multi-Agent Pipeline & Automated PR Review',
          text: 'Shared subagent specs across Claude Code, Cursor, Codex, and Gemini with tiered model routing, reusable agent skills, and unattended GitHub-triggered AI PR reviews.',
        },
        {
          lead: 'Full-Stack Production Systems',
          text: 'On-site Stripe Embedded Checkout/webhooks, signed Pro API & isolated MCP handshakes in the Rust auth sidecar, guild-gated Discord Bot DM price alerts, an in-game Lua mailbox panel, and a local Python/Playwright regression suite.',
        },
      ],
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
        'Pack Buddy helps your group balance gear across hikers, track pack weight, and export a clean distribution before you hit the trail. Plan trips locally or sign in to sync and share.',
      tech: ['Angular', 'TypeScript', '.NET', 'SQL', 'Azure'],
      showVisitLink: true,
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
