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
    icon: string;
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
        { name: 'Angular (v20)', level: 95, category: 'Frameworks', icon: 'code' },
        { name: 'RxJs & NgRx', level: 90, category: 'Frameworks', icon: 'loop' },
        { name: 'Reactjs', level: 85, category: 'Frameworks', icon: 'code' },
        { name: 'TypeScript', level: 92, category: 'Core', icon: 'terminal' },
        { name: 'JavaScript', level: 95, category: 'Core', icon: 'javascript' },
        { name: 'HTML5 & CSS3', level: 98, category: 'Core', icon: 'html' },
        { name: 'TailwindCSS', level: 90, category: 'UI Libraries', icon: 'palette' },
        { name: 'Bootstrap & Sass', level: 92, category: 'UI Libraries', icon: 'style' },
        { name: 'PrimeNG', level: 88, category: 'UI Libraries', icon: 'grid_view' },
        { name: 'Angular Material', level: 90, category: 'UI Libraries', icon: 'layers' },
        { name: 'Git & GitHub', level: 92, category: 'Tools', icon: 'source' },
        { name: 'Firebase', level: 80, category: 'Tools', icon: 'cloud' },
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
