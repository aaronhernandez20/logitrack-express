import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Output, input } from '@angular/core';
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircle, checkmarkCircleOutline, closeCircleOutline } from 'ionicons/icons';

import type { PackagePriority, PackageStatus, WarehousePackage } from '../../models/package.model';

export interface PackageStatusChange {
  id: string;
  newStatus: PackageStatus;
}

@Component({
  selector: 'app-package-card',
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
  imports: [
    DatePipe,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonBadge,
    IonButton,
    IonIcon,
  ],
})
export class PackageCardComponent {
  readonly paquete = input.required<WarehousePackage>();

  @Output() statusChange = new EventEmitter<PackageStatusChange>();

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
    addIcons({ alertCircle, checkmarkCircleOutline, closeCircleOutline });
  }

  cambiarEstado(nuevoEstado: PackageStatus): void {
    this.statusChange.emit({ id: this.paquete().id, newStatus: nuevoEstado });
  }
}
