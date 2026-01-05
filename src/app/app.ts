import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navibar } from './components/navibar/navibar';
import { Cards } from './components/cards/cards';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navibar, Cards],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('cvcnatal');
}
