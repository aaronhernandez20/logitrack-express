import { TestBed } from '@angular/core/testing';

import type { WarehousePackage } from '../../models/package.model';

import type { PackageStatusChange } from './package-card.component';
import { PackageCardComponent } from './package-card.component';

const PAQUETE: WarehousePackage = {
  id: '3f6c2a1e-8b4d-4c7a-9e21-5a0d7b3c9f10',
  trackingCode: 'LTK-1042-ES',
  destinationHub: 'Madrid - Coslada',
  weightKg: 12.5,
  priority: 'CRITICAL',
  status: 'IN_TRANSIT',
  timestamp: new Date('2026-11-29T07:45:00'),
};

describe('PackageCardComponent', () => {
  it('muestra el código del paquete recibido por input()', () => {
    const fixture = TestBed.createComponent(PackageCardComponent);
    fixture.componentRef.setInput('paquete', PAQUETE);
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent;
    expect(texto).toContain('LTK-1042-ES');
  });

  it('emite statusChange con el id y el nuevo estado', () => {
    const fixture = TestBed.createComponent(PackageCardComponent);
    fixture.componentRef.setInput('paquete', PAQUETE);

    const emitidos: PackageStatusChange[] = [];
    fixture.componentInstance.statusChange.subscribe((cambio) => emitidos.push(cambio));

    fixture.componentInstance.cambiarEstado('INSPECTED');

    expect(emitidos).toEqual([{ id: PAQUETE.id, newStatus: 'INSPECTED' }]);
  });
});
