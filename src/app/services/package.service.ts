import { Injectable, computed, signal } from '@angular/core';

import type { PackageStatus, WarehousePackage } from '../models/package.model';

const INITIAL_PACKAGES: readonly WarehousePackage[] = [
  {
    id: '3f6c2a1e-8b4d-4c7a-9e21-5a0d7b3c9f10',
    trackingCode: 'LTK-1042-ES',
    destinationHub: 'Madrid - Coslada',
    weightKg: 12.5,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-29T07:45:00'),
  },
  {
    id: 'a91d4e7b-2c3f-4b8e-8d15-6f2a9c0e4b71',
    trackingCode: 'LTK-2087-ES',
    destinationHub: 'Barcelona - Zona Franca',
    weightKg: 3.2,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-29T08:10:00'),
  },
  {
    id: 'c5b8f2d3-7e1a-4f6c-b2d9-0e4a8c1f3d52',
    trackingCode: 'LTK-3115-ES',
    destinationHub: 'Valencia - Puerto',
    weightKg: 27.8,
    priority: 'LOW',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-29T08:32:00'),
  },
  {
    id: 'e2a7c9b4-5d8f-4a1e-9c63-7b0f2d5e8a93',
    trackingCode: 'LTK-4250-ES',
    destinationHub: 'Sevilla - Majarabique',
    weightKg: 8.4,
    priority: 'CRITICAL',
    status: 'REJECTED',
    timestamp: new Date('2026-11-29T09:05:00'),
  },
  {
    id: '7d4e1b8c-9a2f-4e5d-a6b7-3c8f0e1d2a64',
    trackingCode: 'LTK-5368-ES',
    destinationHub: 'Bilbao - Zierbena',
    weightKg: 1.9,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-29T09:40:00'),
  },
  {
    id: 'b6f3a8d1-4c2e-4b9a-8f70-2d5c9e1a7b35',
    trackingCode: 'LTK-6471-ES',
    destinationHub: 'Zaragoza - PLAZA',
    weightKg: 45.0,
    priority: 'LOW',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-29T10:15:00'),
  },
];

@Injectable({ providedIn: 'root' })
export class PackageService {
  private readonly packagesState = signal<readonly WarehousePackage[]>(INITIAL_PACKAGES);

  readonly packages = this.packagesState.asReadonly();

  readonly totalPackages = computed(() => this.packagesState().length);

  readonly pendingPackages = computed(() => this.packagesState().filter((p) => p.status === 'IN_TRANSIT').length);

  updateStatus(id: string, newStatus: PackageStatus): void {
    this.packagesState.update((list) => list.map((p) => (p.id === id ? { ...p, status: newStatus } : p)));
  }
}
