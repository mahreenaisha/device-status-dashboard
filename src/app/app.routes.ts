import { Routes } from '@angular/router';
import { DeviceList } from './device-list/device-list';
import { DeviceDetail } from './device-detail/device-detail';
import { DeviceForm } from './device-form/device-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'devices',
    pathMatch: 'full'
  },
  {
    path: 'devices',
    component: DeviceList
  },
  {
    path: 'devices/:id',
    component: DeviceDetail
  },
  {
    path: 'add',
    component: DeviceForm
  },
  {
    path: 'edit/:id',
    component: DeviceForm
  }
];