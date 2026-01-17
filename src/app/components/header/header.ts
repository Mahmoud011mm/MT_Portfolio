import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [
        CommonModule,
        RouterLink,
        RouterLinkActive,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatSidenavModule,
    ],
    templateUrl: './header.html',
    styleUrl: './header.css',
})
export class Header {
    protected readonly isScrolled = signal(false);
    protected readonly isMobileMenuOpen = signal(false);

    @HostListener('window:scroll')
    onWindowScroll() {
        this.isScrolled.set(window.scrollY > 50);
    }

    toggleMobileMenu() {
        this.isMobileMenuOpen.update((value) => !value);
    }

    closeMobileMenu() {
        this.isMobileMenuOpen.set(false);
    }
}
