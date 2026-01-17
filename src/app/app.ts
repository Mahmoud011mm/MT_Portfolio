import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { SocialIcons } from './components/social-icons/social-icons';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, SocialIcons],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App { }
