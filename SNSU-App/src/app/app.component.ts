import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { schoolOutline, peopleOutline, bookOutline, personOutline, flaskOutline, libraryOutline, ribbonOutline, businessOutline } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    RouterLink, 
    RouterLinkActive, 
    IonApp, 
    IonSplitPane, 
    IonMenu, 
    IonContent, 
    IonList, 
    IonListHeader, 
    IonNote, 
    IonMenuToggle, 
    IonItem, 
    IonIcon, 
    IonLabel, 
    IonRouterOutlet
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Home', url: '/home', icon: 'home' },
    { title: 'The School', url: '/the-school', icon: 'school' },
    { title: 'Administration', url: '/administration', icon: 'people' },
    { title: 'Academics', url: '/academics', icon: 'book' },
    { title: 'Faculty', url: '/faculty', icon: 'person' },
    { title: 'Students', url: '/students', icon: 'people' },
    { title: 'RIE', url: '/rie', icon: 'flask' },
    { title: 'Library', url: '/library', icon: 'library' },
    { title: 'Alumni', url: '/alumni', icon: 'ribbon' },
    { title: 'Campuses', url: '/campuses', icon: 'business' },
  ];

  public labels = [];

  constructor() {
    addIcons({ 
      schoolOutline, 
      peopleOutline, 
      bookOutline, 
      personOutline, 
      flaskOutline, 
      libraryOutline, 
      ribbonOutline, 
      businessOutline 
    });
  }
}
