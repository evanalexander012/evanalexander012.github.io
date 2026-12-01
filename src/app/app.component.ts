import { DOCUMENT, NgFor, NgIf, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MatButtonModule,
    NgFor,
    NgIf,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FontAwesomeModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('cursorGlow') cursorGlowRef?: ElementRef<HTMLDivElement>;
  @ViewChild('cursorDots') cursorDotsRef?: ElementRef<HTMLDivElement>;

  title = 'evanjayalexander.com';
  readonly email = 'evanalexander012@gmail.com';
  emailCopied = false;
  faLinkedin = faLinkedin;
  faGithub = faGithub;
  faEnvelope = faEnvelope;

  readonly navItems = [
    { path: '/', label: 'Home', exact: true },
    { path: '/about', label: 'About', exact: false },
    { path: '/projects', label: 'Projects', exact: false },
    { path: '/resume', label: 'Resume', exact: false },
  ];

  isHomeRoute = true;
  private routerSub?: Subscription;
  private copyTimer: ReturnType<typeof setTimeout> | null = null;
  private cleanupCursor: (() => void) | null = null;

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly router: Router,
    private readonly ngZone: NgZone,
  ) {}

  ngOnInit(): void {
    this.syncRouteState();
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncRouteState());
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (
      window.matchMedia?.(
        '(prefers-reduced-motion: reduce), (hover: none), (pointer: coarse)',
      ).matches
    ) {
      return;
    }

    const glowEl = this.cursorGlowRef?.nativeElement;
    const dotsEl = this.cursorDotsRef?.nativeElement;
    if (!glowEl || !dotsEl) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let hasMoved = false;
      let rafId: number | null = null;

      const applyCoords = (x: number, y: number): void => {
        const mx = `${x.toFixed(1)}px`;
        const my = `${y.toFixed(1)}px`;
        glowEl.style.setProperty('--mx', mx);
        glowEl.style.setProperty('--my', my);
        dotsEl.style.setProperty('--mx', mx);
        dotsEl.style.setProperty('--my', my);
      };

      const setActive = (active: boolean): void => {
        glowEl.classList.toggle('active', active);
        dotsEl.classList.toggle('active', active);
      };

      const tick = (): void => {
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;

        if (Math.hypot(targetX - currentX, targetY - currentY) < 0.35) {
          currentX = targetX;
          currentY = targetY;
          applyCoords(currentX, currentY);
          rafId = null;
          return;
        }

        applyCoords(currentX, currentY);
        rafId = window.requestAnimationFrame(tick);
      };

      const onPointerMove = (event: PointerEvent): void => {
        if (event.pointerType === 'touch') {
          return;
        }

        targetX = event.clientX;
        targetY = event.clientY;

        if (!hasMoved) {
          hasMoved = true;
          currentX = targetX;
          currentY = targetY;
          applyCoords(currentX, currentY);
          setActive(true);
          return;
        }

        setActive(true);
        if (rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const onDeactivate = (): void => {
        hasMoved = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        setActive(false);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      this.document.addEventListener('pointerleave', onDeactivate, { passive: true });
      window.addEventListener('blur', onDeactivate);

      this.cleanupCursor = () => {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        window.removeEventListener('pointermove', onPointerMove);
        this.document.removeEventListener('pointerleave', onDeactivate);
        window.removeEventListener('blur', onDeactivate);
      };
    });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.cleanupCursor?.();
    this.cleanupCursor = null;
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.classList.remove('home-page');
      this.document.documentElement.classList.remove('home-page');
    }
  }

  async copyEmail(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(this.email);
      } else {
        this.fallbackCopyEmail();
      }
    } catch {
      this.fallbackCopyEmail();
    }

    this.emailCopied = true;
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
    this.copyTimer = setTimeout(() => {
      this.emailCopied = false;
      this.copyTimer = null;
    }, 2500);
  }

  private fallbackCopyEmail(): void {
    const textarea = this.document.createElement('textarea');
    textarea.value = this.email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    this.document.body.appendChild(textarea);
    textarea.select();
    try {
      this.document.execCommand('copy');
    } catch {
      // Ignore fallback errors in restricted environments
    }
    this.document.body.removeChild(textarea);
  }

  private syncRouteState(): void {
    this.isHomeRoute = this.router.url.split('?')[0] === '/' || this.router.url === '';
    this.updateHomeScrollLock();
  }

  private updateHomeScrollLock(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.document.body.classList.toggle('home-page', this.isHomeRoute);
    this.document.documentElement.classList.toggle('home-page', this.isHomeRoute);
  }
}
