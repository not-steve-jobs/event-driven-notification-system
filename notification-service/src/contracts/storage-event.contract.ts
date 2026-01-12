import { StorageType } from '../notifications/enums/storage-type.enum';

export interface StorageEvent {
  event: 'DATA_STORED';
  storageType: StorageType;
  id: string;
  timestamp: string;
}
