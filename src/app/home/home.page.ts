import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonItem,
  IonLabel,
  IonCheckbox,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButtons,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { settingsOutline } from 'ionicons/icons';

import { Movimientos } from '../interfaces/movimientos';
import { MovimientoNuevoComponent } from '../components/movimiento-nuevo/movimiento-nuevo.component';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ToastController, AlertController, ModalController } from '@ionic/angular';

import { IonList, IonSkeletonText } from '@ionic/angular';
// import { TaskItemComponent } from '../components/task-item/task-item.component';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonItem,
    IonCheckbox,
    IonLabel,
    IonButton,
    IonGrid,
    IonRow,
    IonCol,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButtons,
    IonIcon,
    RouterLink,
    MovimientoNuevoComponent,
    CommonModule
  ]
})
export class HomePage {

  public cargando: boolean = true; // Nueva propiedad para controlar el estado
  public listaDeMovimientos: Movimientos[] = [];


  // listaDeMovimientos: Movimientos[] = [
  //   { id: 1, titulo: 'Hacer la compra mercadona', razon: 'Comida', cantidad: 50, pagado: true, tipo: 'gasto' },
  //   { id: 2, titulo: 'Suscripcion Netflix', razon: 'Ocio', cantidad: 20, pagado: false, tipo: 'gasto' },
  //   { id: 3, titulo: 'Nothing Phone 4a', razon: 'Tecnologia', cantidad: 250, pagado: false, tipo: 'gasto' },
  //   { id: 4, titulo: 'Nómina', razon: 'Trabajo', cantidad: 1500, pagado: true, tipo: 'ingreso' },
  //   { id: 5, titulo: 'Pago Bizum', razon: 'Bizum', cantidad: 100, pagado: true, tipo: 'ingreso' },
  //   { id: 6, titulo: 'Taller de coche', razon: 'Coche', cantidad: 300, pagado: true, tipo: 'gasto'},
  //   { id: 7, titulo: 'Retiro Bitcoin', razon: 'Bitcoin', cantidad: 2500, pagado: true, tipo: 'ingreso'},
  //   { id: 8, titulo: 'Pago alquiler', razon: 'Casa', cantidad: 800, pagado: true, tipo: 'gasto'},
  // ];

  capitalInicial: number = 0;

  constructor(
    private toastController: ToastController,
    private alertController: AlertController,
    private modalController: ModalController) {
    setTimeout(() => {
      this.listaDeMovimientos = [
        { id: 1, titulo: 'Hacer la compra mercadona', razon: 'Comida', cantidad: 50, pagado: true, tipo: 'gasto' },
        { id: 2, titulo: 'Suscripcion Netflix', razon: 'Ocio', cantidad: 20, pagado: false, tipo: 'gasto' },
        { id: 3, titulo: 'Nothing Phone 4a', razon: 'Tecnologia', cantidad: 250, pagado: false, tipo: 'gasto' },
        { id: 4, titulo: 'Nómina', razon: 'Trabajo', cantidad: 1500, pagado: true, tipo: 'ingreso' },
        { id: 5, titulo: 'Pago Bizum', razon: 'Bizum', cantidad: 100, pagado: true, tipo: 'ingreso' },
        { id: 6, titulo: 'Taller de coche', razon: 'Coche', cantidad: 300, pagado: true, tipo: 'gasto' },
        { id: 7, titulo: 'Retiro Bitcoin', razon: 'Bitcoin', cantidad: 2500, pagado: true, tipo: 'ingreso' },
        { id: 8, titulo: 'Pago alquiler', razon: 'Casa', cantidad: 800, pagado: true, tipo: 'gasto' },
      ];
      this.cargando = false; // Cambiamos el estado a "cargado"
    }, 2000);
    addIcons({ settingsOutline });
  }

  get totalIngresos(): number {
    return this.listaDeMovimientos
      .filter(m => m.tipo === 'ingreso')
      .reduce((total, m) => total + m.cantidad, 0);
  }

  get totalGastos(): number {
    return this.listaDeMovimientos
      .filter(m => m.tipo === 'gasto')
      .reduce((total, m) => total + m.cantidad, 0);
  }

  get saldoDisponible(): number {
    return this.totalIngresos - this.totalGastos;
  }

  obtenerImagen(razon: string): string {

    switch (razon.toLowerCase()) {

      case 'bitcoin':
        return 'assets/img/bitcoin.png';

      case 'bizum':
        return 'assets/img/bizum.png';

      case 'coche':
        return 'assets/img/coche.png';

      case 'comida':
        return 'assets/img/comida.png';

      case 'casa':
        return 'assets/img/casa.png';

      case 'tecnologia':
        return 'assets/img/tecnologia.png';

      case 'trabajo':
        return 'assets/img/trabajo.png';

      case 'ocio':
        return 'assets/img/ocio.png';

      default:
        return 'assets/img/home.png';
    }
  }

  // Nueva propiedad: un objeto Movimiento para enlazar con el formulario
  public nuevoMovimiento: Movimientos = {
    id: 0, // Daremos un ID real al añadirla
    titulo: "", // Enlazaremos esto al input
    razon: "", // Enlazaremos esto al input
    cantidad: 0, // Enlazaremos esto al input
    pagado: false, // Enlazaremos esto al input
    tipo: "gasto" // Enlazaremos esto al input
  };

  // Método modificado para añadir la tarea desde el objeto
  agregarMovimiento() {
    // Verificamos que el título no esté vacío
    if (this.nuevoMovimiento.titulo.trim().length === 0) {
      return; // No hacemos nada si está vacío
    }

    // Creamos una copia del objeto para añadir a la lista
    // Le asignamos un ID único y usamos el título del formulario
    const movimientoParaAnadir: Movimientos = {
      ...this.nuevoMovimiento, // Copia las propiedades existentes (titulo, completada)
      id: Date.now()     // Asigna un nuevo ID
    };

    // Añadimos la nueva tarea al principio del array
    this.listaDeMovimientos.unshift(movimientoParaAnadir);

    // Reseteamos el objeto del formulario para la siguiente tarea
    this.nuevoMovimiento = { id: 0, titulo: "", razon: "", cantidad: 0, pagado: false, tipo: "gasto" };
  }

  async mostrarToast() {
    const toast = await this.toastController.create({
      message: 'Este mes has gastado ' + this.totalGastos + ' €. Has empezado el mes con ' + (this.saldoDisponible + this.totalGastos) + ' €',
      duration: 2000, // Se cierra solo a los 2 segundos
      position: 'bottom', // 'top', 'middle', 'bottom'
      color: 'success',   // Color del tema (opcional)
      buttons: ['OK']     // Botón de cierre opcional
    });
    await toast.present();
  }

  async mostrarAlertaSimple() {
    const alert = await this.alertController.create({
      header: 'Información',
      subHeader: 'Mensaje importante',
      message: 'Esto es una alerta que requiere atención.',
      buttons: ['Entendido']
    });
    await alert.present();
  }

  // Alerta de confirmación con lógica
  async mostrarAlertaConfirmacion() {
    const alert = await this.alertController.create({
      header: '¿Estás seguro?',
      message: 'Esta acción no se puede deshacer.',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel', // Cierra la alerta sin más
          handler: () => { console.log('Cancelado'); }
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            console.log('Confirmado: Elemento eliminado');
            // Aquí llamaríamos a la lógica de borrado
          }
        }
      ]
    });
    await alert.present();
  }

  async abrirModal() {
    const modal = await this.modalController.create({
      component: MovimientoNuevoComponent,
      // Pasamos datos al modal
      componentProps: {
        mensaje: 'Este mensaje viene de la Home'
      }
    });

    await modal.present();

    // Esperamos a que se cierre para leer la respuesta
    const { data, role } = await modal.onDidDismiss();

    if (role === 'confirm') {
      console.log('Modal cerrado. Datos recibidos:', data);
    }
  }

}