import { Component, signal } from '@angular/core';
import { CardForm } from "./card-form/card-form";

@Component({
  selector: 'app-root',
  imports: [CardForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('creditcard');
    
}
