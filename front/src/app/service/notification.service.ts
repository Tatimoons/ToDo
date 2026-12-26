import {Injectable, signal} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
    private readonly currentMessage = signal<string | null>(null);

    readonly message = this.currentMessage.asReadonly();

    warning(message: string) {
        this.currentMessage.set(message);
    }

    dismiss() {
        this.currentMessage.set(null);
    }
}
