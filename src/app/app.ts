import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  nom = ' soumaya';
  prenom = 'anas';
  age = 20;
  datebirthday = 2000;

  imageurl = 'https://picsum.photos/200/150?random=1';

  protected onClik() {
    console.log(' bonjour');
  }
  variable = 12;
}

