import { DOCUMENT, NgFor, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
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
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FontAwesomeModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'evanjayalexander.com';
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

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.syncRouteState();
    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncRouteState());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    this.document.body.classList.remove('home-page');
    this.document.documentElement.classList.remove('home-page');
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
