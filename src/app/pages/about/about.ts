import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatChipsModule, MatIconModule],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About {
    protected readonly intro = signal({
        title: 'About Me',
        description: 'Passionate developer with expertise in modern web technologies. I love creating innovative solutions and learning new technologies to solve complex problems.',
    });

    protected readonly experience = signal([
        {
            year: '07/2025 – 12/2025',
            role: 'Front-End Developer & Cross-Platform (Internship)',
            company: 'ITI (Information Technology Institute)',
            description: 'Intensive Training Program (ITP) focusing on modern front-end technologies and cross-platform development.',
        },
        {
            year: '07/2024 – 02/2025',
            role: 'Front-End Developer',
            company: 'AZZRAQ Company',
            description: 'Developed web applications using JS, TS, Angular, NgRx, and Angular Material. Focused on maintaining and increasing application performance.',
        },
        {
            year: '07/2022 – 10/2022',
            role: 'Front-End Developer',
            company: 'Sparks Company',
            description: 'Designed and developed web applications using Sass, TailwindCSS, JavaScript, TypeScript, and Angular.',
        },
    ]);

    protected readonly interests = signal([
        'Front-End Development',
        'Back-End Development',
        'Full-Stack Development',
        'AI Tools',
        'UI/UX Design',
        'Open Source',
        'DevOps',

    ]);
}
