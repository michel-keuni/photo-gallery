import { Component, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, IonImg 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { Photo } from '../services/photo';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, IonImg
  ]
})
export class Tab2Page {

  protected photoService = inject(Photo);

  constructor() {
    addIcons({camera})
  }

}
