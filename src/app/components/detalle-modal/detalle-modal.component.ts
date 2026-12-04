import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-detalle-modal',
  templateUrl: './detalle-modal.component.html',
  styleUrls: ['./detalle-modal.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent],
})
export class DetalleModalComponent  implements OnInit {
  @Input() mensaje: string = ''; // Dato que recibimos

  constructor(private modalController: ModalController) {}

  cerrar() {
    // Cerramos devolviendo un dato
    this.modalController.dismiss({ leido: true }, 'confirm');
  }

  ngOnInit() {}

  

}

