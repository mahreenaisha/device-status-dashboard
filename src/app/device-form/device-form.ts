import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Device } from '../device';
import { DeviceService } from '../device.service';

@Component({
  selector: 'app-device-form',
  imports: [FormsModule],
  templateUrl: './device-form.html',
  styleUrl: './device-form.css'
})
export class DeviceForm {
  private deviceService = inject(DeviceService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  device = signal<Device>({
    id: '',
    name: '',
    status: 'Idle'
  });

  isEdit = signal(false);
  loading = signal(false);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    console.log('ROUTE ID:', id);

    if (id) {
      this.isEdit.set(true);

      this.deviceService
        .getDevice(id)
        .subscribe({
          next: (data) => {
            console.log('EDIT DEVICE:', data);
            this.device.set(data);
          },
          error: () => {
            console.log('Failed to load device');
          }
        });
    }
  }

  updateName(name: string) {
    this.device.update(device => ({
      ...device,
      name
    }));
  }

  updateStatus(status: Device['status']) {
    this.device.update(device => ({
      ...device,
      status
    }));
  }

  save() {
    this.loading.set(true);

    if (this.isEdit()) {
      this.deviceService
        .updateDevice(this.device())
        .subscribe({
          next: () => {
            this.router.navigate(['/devices']);
          },
          error: () => {
            this.loading.set(false);
          }
        });
    } else {
      this.deviceService
        .addDevice(this.device())
        .subscribe({
          next: () => {
            this.router.navigate(['/devices']);
          },
          error: () => {
            this.loading.set(false);
          }
        });
    }
  }

  cancel() {
    this.router.navigate(['/devices']);
  }
}