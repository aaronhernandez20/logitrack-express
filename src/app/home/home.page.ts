import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import type { SearchbarCustomEvent, SegmentCustomEvent } from '@ionic/angular';
import {
  IonBadge,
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
import { alertCircle, checkmarkCircleOutline, closeCircleOutline, cubeOutline } from 'ionicons/icons';

import type { PackagePriority, PackageStatus } from '../models/package.model';
import { PackageService } from '../services/package.service';

type PriorityFilter = PackagePriority | 'ALL';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    DatePipe,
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
    IonBadge,
    IonIcon,
    IonNote,
  ],
})
export class HomePage {
  private readonly packageService = inject(PackageService);

  readonly textoBusqueda = signal('');
  readonly prioridadSeleccionada = signal<PriorityFilter>('ALL');

  readonly pendingPackages = this.packageService.pendingPackages;

  readonly paquetesFiltrados = computed(() => {
    const texto = this.textoBusqueda().trim().toUpperCase();
    const prioridad = this.prioridadSeleccionada();

    return this.packageService.packages().filter((p) => {
      const cumplePrioridad = prioridad === 'ALL' || p.priority === prioridad;
      const cumpleBusqueda = p.trackingCode.toUpperCase().includes(texto);
      return cumplePrioridad && cumpleBusqueda;
    });
  });

  readonly etiquetaEstado: Record<PackageStatus, string> = {
    IN_TRANSIT: 'En tránsito',
    INSPECTED: 'Inspeccionado',
    REJECTED: 'Rechazado',
  };

  readonly colorEstado: Record<PackageStatus, string> = {
    IN_TRANSIT: 'warning',
    INSPECTED: 'success',
    REJECTED: 'danger',
  };

  readonly etiquetaPrioridad: Record<PackagePriority, string> = {
    CRITICAL: 'Crítica',
    STANDARD: 'Estándar',
    LOW: 'Baja',
  };

  constructor() {
    addIcons({ alertCircle, checkmarkCircleOutline, closeCircleOutline, cubeOutline });
  }

  buscar(event: SearchbarCustomEvent): void {
    const valor = event.detail.value;
    this.textoBusqueda.set(valor ? valor : '');
  }

  cambiarPrioridad(event: SegmentCustomEvent): void {
    this.prioridadSeleccionada.set(event.detail.value as PriorityFilter);
  }

  cambiarEstado(id: string, nuevoEstado: PackageStatus, sliding: IonItemSliding): void {
    this.packageService.updateStatus(id, nuevoEstado);
    sliding.close();
  }
}
