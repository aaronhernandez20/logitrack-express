import { TestBed } from '@angular/core/testing';

import { TRACKING_CODE_PATTERN } from '../models/package.model';

import { PackageService } from './package.service';

describe('PackageService', () => {
  let service: PackageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageService);
  });

  it('carga los paquetes iniciales', () => {
    expect(service.totalPackages()).toBe(6);
  });

  it('todos los códigos siguen el formato LTK-XXXX-ES', () => {
    const codes = service.packages().map((p) => p.trackingCode);
    expect(codes.every((code) => TRACKING_CODE_PATTERN.test(code))).toBe(true);
  });

  it('cambia el estado de un paquete sin modificar el array original', () => {
    const before = service.packages();
    const first = before[0];

    service.updateStatus(first.id, 'INSPECTED');

    expect(service.packages()).not.toBe(before);
    expect(service.packages()[0].status).toBe('INSPECTED');
    expect(before[0].status).toBe('IN_TRANSIT');
  });
});
