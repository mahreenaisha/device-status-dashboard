import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Device} from './device';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Device Status Dashboard';
  subtitle = 'Welcome to my device dashboard';

}
