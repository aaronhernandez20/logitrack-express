export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';

export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export const TRACKING_CODE_PATTERN = /^LTK-\d{4}-ES$/;

export interface WarehousePackage {
  id: string;
  trackingCode: string;
  destinationHub: string;
  weightKg: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}
