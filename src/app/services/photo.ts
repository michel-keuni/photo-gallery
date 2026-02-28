import { Injectable, signal } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { UserPhoto } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class Photo {
  
  public photos = signal<UserPhoto[]>([])

  public async addNewToGallery(){
    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      quality: 100
    });

    this.photos.update(prev => [
      {
        filepath: 'soo...',
        webviewPath: capturedPhoto.webPath!
      },
      ...prev
    ])
    
  }

  
}
