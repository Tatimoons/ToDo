import {Component, inject} from '@angular/core';
import {NotificationService} from '../../../service/notification.service';
import {Button} from '../button/button';

@Component({
  selector: 'app-notification',
    imports: [
        Button
    ],
  templateUrl: './notification.html',
  styleUrl: './notification.scss',
})
export class Notification {
    protected readonly notificationService = inject(NotificationService)
}
