import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        CommonModule,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatChipsModule,
    ],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home {
    protected readonly cvUrl = 'https://drive.google.com/file/d/1J7vsSg3qn8ApDT7iUybnc7hxCdxDZCOS/view?usp=drive_link';
    protected readonly profileImage = 'assets/images/profile.jpg';

    protected readonly greeting = signal('Hello, I\'m');
    protected readonly name = signal('Mahmoud Mokhtar Turky');
    protected readonly title = signal('Front-End Developer (Angular)');
    protected readonly tagline = signal('Passionate developer with +1 year of experience in Angular, crafting high-performance and responsive web applications.');

    protected readonly quickLinks = signal([
        { label: 'About Me', route: '/about' },
        { label: 'My Skills', route: '/skills' },
        { label: 'Projects', route: '/projects' },
        { label: 'Get in Touch', route: '/contact' },
    ]);

    downloadCV() {
        window.open(this.cvUrl, '_blank');
    }

    scrollToSection(route: string) {
        window.location.href = route;
    }
}
