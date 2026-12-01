import {Component, input, output} from '@angular/core';
import {TextFieldMode} from './text-field-mode';

@Component({
    selector: 'app-text-field',
    imports: [],
    templateUrl: './text-field.html',
    styleUrl: './text-field.scss',
})
export class TextField {
    readonly mode = input.required<TextFieldMode>();
    readonly value = input('');
    readonly valueChange = output<string>();

    protected readonly TextFieldMode = TextFieldMode;
}
