import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule],
    templateUrl: './footer.html',
    styleUrl: './footer.css',
})
export class Footer {
    protected readonly currentYear = new Date().getFullYear();

    protected readonly socialLinks = [
        { name: 'GitHub', icon: 'code', url: 'https://github.com' },
        { name: 'LinkedIn', icon: 'work', url: 'https://linkedin.com' },
        { name: 'Twitter', icon: 'tag', url: 'https://twitter.com' },
    ];
}
