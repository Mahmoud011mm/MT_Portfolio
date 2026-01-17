import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';

interface Skill {
    name: string;
    level: number;
    category: string;
    icon?: string;
    svg?: string;
}

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatChipsModule,
        MatProgressBarModule,
        MatIconModule,
    ],
    templateUrl: './skills.html',
    styleUrl: './skills.css',
})
export class Skills {
    protected readonly selectedCategory = signal<string>('All');

    protected readonly skills = signal<Skill[]>([
        {
            name: 'Angular (v20)',
            level: 95,
            category: 'Frameworks',
            svg: '<path d="M12 0L1.75 3.65l1.58 13.79L12 24l8.67-6.56 1.58-13.79zM12 3.65l6.56 2.87-1.15 10.05L12 20.35l-5.41-3.78-1.15-10.05z"/>'
        },
        {
            name: 'RxJs & NgRx',
            level: 90,
            category: 'Frameworks',
            icon: 'loop'
        },
        {
            name: 'Reactjs',
            level: 85,
            category: 'Frameworks',
            svg: '<path d="M24 12c0 1.02-.34 2-1 2.8-.7-.9-1.5-1.7-2.3-2.5-.8-.8-1.7-1.4-2.7-1.9.3-1.1.4-2.2.4-3.4 0-1.1-.1-2.2-.4-3.3 1 .5 1.9 1.1 2.7 1.9.8.8 1.6 1.7 2.3 2.6.7.8 1 1.8 1 2.8m-8.1 4c0 .3-.1.7-.2 1-.1.3-.2.6-.4.9.4.5.8 1 1.2 1.6.4.5.7 1.1 1 1.7-1 .3-2.1.4-3.2.4-1.1 0-2.2-.1-3.3-.4.3-.6.6-1.2 1-1.7.4-.5.8-1 1.2-1.6-.2-.3-.3-.6-.4-.9-.1-.3-.2-.7-.2-1l-.1-1H16zM12 18.2c-.4 0-.8-.1-1.2-.2-.3-.1-.7-.2-1-.4-.6.7-1.2 1.5-1.8 2.3-.6.8-1.1 1.7-1.5 2.6.9.1 1.9.2 2.8.2.9 0 1.9-.1 2.8-.2-.4-.9-.9-1.8-1.5-2.6-.5-.8-1.1-1.6-1.7-2.3-.3.2-.7.3-1 .4-.4.1-.8.2-1.2.2zM2.3 8.3C3 7.5 3.8 6.6 4.6 5.8c.8-.8 1.7-1.4 2.7-1.9-.3 1.1-.4 2.2-.4 3.4 0 1.1.1 2.2.4 3.4-1 .5-1.9 1.1-2.7 1.9-.8.8-1.6 1.7-2.3 2.5-.3-.8-.3-1.7-.3-2.5 0-1.4.2-2.3 1-4.3z"/>'
        },
        {
            name: 'TypeScript',
            level: 92,
            category: 'Core',
            svg: '<path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zM17.31 9.482h-3.931v9.648h-2.162V9.482H7.286V7.613h10.024v1.869z"/>'
        },
        {
            name: 'JavaScript',
            level: 95,
            category: 'Core',
            svg: '<path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.732-.345-1.618-.623-1.618-1.132 0-.322.251-.55.67-.55.51 0 .805.215 1.114.717l2.25-1.428c-.461-.837-1.144-1.391-2.146-1.59-.806-.184-2.13-.122-2.924.47-.945.717-1.004 1.722-1.004 2.308 0 1.838 1.171 2.502 2.651 3.12 1.054.437 2.155.673 2.155 1.542 0 .584-.537.915-1.343.915-.895 0-1.551-.383-2.029-1.077l-2.001 1.258c.677 1.21 1.895 1.95 3.996 1.95 2.532 0 4.137-1.309 4.137-3.411v-.102z"/>'
        },
        {
            name: 'HTML5 & CSS3',
            level: 98,
            category: 'Core',
            svg: '<path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>'
        },
        {
            name: 'TailwindCSS',
            level: 90,
            category: 'UI Libraries',
            svg: '<path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>'
        },
        {
            name: 'Bootstrap & Sass',
            level: 92,
            category: 'UI Libraries',
            svg: '<path d="M12 0L1.75 3.65l1.58 13.79L12 24l8.67-6.56 1.58-13.79z"/>'
        },
        {
            name: 'PrimeNG',
            level: 88,
            category: 'UI Libraries',
            icon: 'grid_view'
        },
        {
            name: 'Angular Material',
            level: 90,
            category: 'UI Libraries',
            svg: '<path d="M12 0L1.75 3.65l1.58 13.79L12 24l8.67-6.56 1.58-13.79z"/>'
        },
        {
            name: 'Git & GitHub',
            level: 92,
            category: 'Tools',
            svg: '<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>'
        },
        {
            name: 'Firebase',
            level: 80,
            category: 'Tools',
            svg: '<path d="M3.89 15.672L6.255.461A.544.544 0 017.27.286l2.365 3.731-5.745 11.655zm16.22 3.141l-1.921-12.043a.544.544 0 00-.916-.271L3.064 18.783l8.23 4.628a1.63 1.63 0 001.631 0l7.185-4.598zM14.004 7.641l-2.004-3.832-7.53 14.542 9.534-10.71z"/>'
        },
    ]);

    protected readonly categories = computed(() => {
        const cats = new Set(this.skills().map(s => s.category));
        return ['All', ...Array.from(cats)];
    });

    protected readonly filteredSkills = computed(() => {
        const category = this.selectedCategory();
        return category === 'All'
            ? this.skills()
            : this.skills().filter(s => s.category === category);
    });

    selectCategory(category: string) {
        this.selectedCategory.set(category);
    }
}
