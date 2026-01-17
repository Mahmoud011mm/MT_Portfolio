import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

interface Project {
    title: string;
    description: string;
    image: string;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
}

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatChipsModule,
        MatButtonModule,
        MatIconModule,
        MatDialogModule,
    ],
    templateUrl: './projects.html',
    styleUrl: './projects.css',
})
export class Projects {
    protected readonly projects = signal<Project[]>([
        {
            title: 'Turk-Store',
            description: 'Front-end e-commerce application developed with Angular 20. Features component communication, routing, and responsive design.',
            image: 'assets/images/project-turk-store.jpg',
            technologies: ['Angular 20', 'TailwindCSS', 'Signals'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
        {
            title: 'Naptah Project',
            description: 'Plant disease detection application combining AI-powered diagnosis with community support and marketplace.',
            image: 'assets/images/project-naptah.jpg',
            technologies: ['Angular', 'AI/ML', 'PrimeNG'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
        {
            title: 'HR System',
            description: 'Performance and attendance management system focusing on corporate efficiency.',
            image: 'assets/images/project-hr.jpg',
            technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
        {
            title: 'Invoice-App',
            description: 'E-commerce purchasing application built with robust form handling and Material design.',
            image: 'assets/images/project-invoice.jpg',
            technologies: ['Angular', 'Angular Material', 'Reactive Forms'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
        {
            title: 'Makan Project',
            description: 'Accessibility-focused platform for assistive equipment for people with special needs.',
            image: 'assets/images/project-makan.jpg',
            technologies: ['Angular', 'Responsive Design', 'Sass'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
        {
            title: 'Kafil-App',
            description: 'Freelance service project developed for Kafil Company.',
            image: 'assets/images/project-kafil.jpg',
            technologies: ['TypeScript', 'Sass', 'Responsive Design'],
            githubUrl: 'https://github.com/Mahmoud011mm',
        },
    ]);

    openLink(url: string | undefined) {
        if (url) {
            window.open(url, '_blank');
        }
    }
}
