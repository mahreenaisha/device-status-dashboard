export interface Device {
  id: string;
  name: string;
  status: 'Running' | 'Idle' | 'Error';
}