import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonApp, IonContent, IonHeader, IonMenu, IonRouterOutlet, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonMenuToggle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [
    IonApp,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonRouterOutlet,
    IonList,
    IonItem,
    IonLabel,
    RouterLink,
    IonMenuToggle
],
})
export class AppComponent {
  constructor() {}
}
