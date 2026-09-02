import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Device } from '../device';
import { DeviceService } from '../device.service';

@Component({
  selector: 'app-device-list',
  imports: [RouterLink],
  templateUrl: './device-list.html',
  styleUrl: './device-list.css'
})
export class DeviceList {

  private deviceService = inject(DeviceService);

  devices = signal<Device[]>([]);

  loading = signal(true);

  error = signal('');

  constructor() {
    console.log('DeviceList created');

    this.loadDevices();
  }

  loadDevices() {

    this.loading.set(true);
    this.error.set('');

    this.deviceService.getDevices().subscribe({

      next: (data) => {

        console.log('DEVICES RECEIVED:', data);

        this.devices.set(data);
        this.loading.set(false);

      },

      error: (error) => {

        console.log('API ERROR:', error);

        this.error.set('Failed to load devices.');
        this.loading.set(false);

      }

    });
  }
}