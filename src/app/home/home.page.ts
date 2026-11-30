import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkCircleOutline, closeCircleOutline, cubeOutline } from 'ionicons/icons';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';

import type { PackageStatusChange } from '../components/package-card/package-card.component';
import { PackageCardComponent } from '../components/package-card/package-card.component';
import type { PackagePriority, PackageStatus } from '../models/package.model';
import { PackageService } from '../services/package.service';

type PriorityFilter = PackagePriority | 'ALL';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItemSliding,
    IonItem,
    IonItemOptions,
    IonItemOption,
    IonIcon,
    IonNote,
    IonButtons,
    PackageCardComponent,
  ],
})
export class HomePage {
  private readonly packageService = inject(PackageService);

  readonly textoBusqueda = signal('');
  readonly prioridadSeleccionada = signal<PriorityFilter>('ALL');

  private readonly textoFiltrado = toSignal(
    toObservable(this.textoBusqueda).pipe(
      debounceTime(250),
      map((texto) => texto.trim().toUpperCase()),
      distinctUntilChanged(),
    ),
    { initialValue: '' },
  );

  readonly pendingPackages = this.packageService.pendingPackages;

  readonly paquetesFiltrados = computed(() => {
    const texto = this.textoFiltrado();
    const prioridad = this.prioridadSeleccionada();

    return this.packageService.packages().filter((p) => {
      const cumplePrioridad = prioridad === 'ALL' || p.priority === prioridad;
      const cumpleBusqueda = p.trackingCode.toUpperCase().includes(texto);
      return cumplePrioridad && cumpleBusqueda;
    });
  });

  constructor() {
    addIcons({ checkmarkCircleOutline, closeCircleOutline, cubeOutline });
  }

  actualizarEstado(cambio: PackageStatusChange): void {
    this.packageService.updateStatus(cambio.id, cambio.newStatus);
  }

  cambiarEstado(id: string, nuevoEstado: PackageStatus, sliding: IonItemSliding): void {
    this.packageService.updateStatus(id, nuevoEstado);
    sliding.close();
  }
}
