/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import { Component, ChangeDetectionStrategy, ChangeDetectorRef, inject } from '@angular/core'
import { BreakpointObserver } from '@angular/cdk/layout'
import { dom } from '@fortawesome/fontawesome-svg-core'
import { RouterOutlet } from '@angular/router'
import { WelcomeComponent } from './welcome/welcome.component'
import { ChallengeSolvedNotificationComponent } from './challenge-solved-notification/challenge-solved-notification.component'
import { CtfSystemWideNotificationComponent } from './ctf-system-wide-notification/ctf-system-wide-notification.component'
import { ServerStartedNotificationComponent } from './server-started-notification/server-started-notification.component'
import { NavbarComponent } from './navbar/navbar.component'
import { SidenavComponent } from './sidenav/sidenav.component'
import { MatSidenavContainer, MatSidenav } from '@angular/material/sidenav'

dom.watch()

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [MatSidenavContainer, MatSidenav, SidenavComponent, NavbarComponent, ServerStartedNotificationComponent, ChallengeSolvedNotificationComponent, CtfSystemWideNotificationComponent, WelcomeComponent, RouterOutlet]
})
export class AppComponent {
  private readonly breakpointObserver = inject(BreakpointObserver)
  private readonly changeDetectorRef = inject(ChangeDetectorRef)

  // On wide screens the side menu is docked permanently, like a typical intranet navigation
  public isDocked = false

  constructor () {
    this.breakpointObserver.observe('(min-width: 1280px)').subscribe((state) => {
      this.isDocked = state.matches
      this.changeDetectorRef.markForCheck()
    })
  }

  // Links in the side menu close it only when it floats over the content
  onSidenavLinkClicked (sidenav: MatSidenav) {
    if (!this.isDocked) {
      void sidenav.toggle()
    }
  }
}
