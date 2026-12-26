import {Component, inject, signal} from '@angular/core';
import {TaskService} from '../../service/task.service';
import {TaskCreateRequest} from '../../model/task.model';
import {finalize} from 'rxjs';
import {TextField} from '../../shared/ui/text-field/text-field';
import {TextFieldMode} from '../../shared/ui/text-field/text-field-mode';
import {Button} from '../../shared/ui/button/button';
import {NotificationService} from '../../service/notification.service';

@Component({
    selector: 'app-new-task',
    imports: [
        TextField,
        Button
    ],
    templateUrl: './new-task.html',
    styleUrl: './new-task.scss',
})
export class NewTask {
    private readonly taskService = inject(TaskService);
    private readonly notificationService = inject(NotificationService);

    protected readonly draftTitle = signal('');
    protected readonly draftDescription = signal('');
    protected readonly isCreatingTask = signal(false);
    protected readonly statusMessage = signal('');

    protected readonly TextFieldMode = TextFieldMode;

    createTask(title: string, description: string) {
        if (title.trim() === '') {
            this.notificationService.warning('Заполните обязательные поля')
            return;
        }

        this.isCreatingTask.set(true);
        this.statusMessage.set('');

        const requestBody: TaskCreateRequest = {
            title: title
        }

        if (description !== '') {
            requestBody.description = description;
        }

        this.taskService.createTask(requestBody)
            .pipe(finalize(() => this.isCreatingTask.set(false)))
            .subscribe({
                next: () => {
                    if (this.draftTitle() === title) {
                        this.draftTitle.set('')
                    }

                    if (this.draftDescription() === description) {
                        this.draftDescription.set('')
                    }
                },
                error: () => this.statusMessage.set('Не удалось создать задачу')
            });
    }
}
