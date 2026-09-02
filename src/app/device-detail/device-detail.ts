import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Device } from '../device';
import { DeviceService } from '../device.service';

@Component({
  selector: 'app-device-detail',
  imports: [RouterLink],
  templateUrl: './device-detail.html',
  styleUrl: './device-detail.css'
})
export class DeviceDetail {
  private route = inject(ActivatedRoute);
  private deviceService = inject(DeviceService);

  device = signal<Device | undefined>(undefined);
  loading = signal(true);
  error = signal('');

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error.set('Device not found.');
      this.loading.set(false);
      return;
    }

    this.deviceService.getDevice(id).subscribe({
      next: (data) => {
        this.device.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Device not found.');
        this.loading.set(false);
      }
    });
  }
}