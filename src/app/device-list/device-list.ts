import { Component } from '@angular/core';
import {Device} from '../device';

@Component({
  imports: [],
  selector: 'app-device-list',
  styleUrl: './device-list.css',
  templateUrl: './device-list.html',
})
export class DeviceList {

  devices: Device[] = [
    {id: 1, name: 'Device A', status: 'Running'},
    {id: 2, name: 'Device B', status: 'Idle'},
    {id: 3, name: 'Device C', status: 'Error'},
    {id: 4, name: 'Device D', status: 'Running'}
  ];

}
