import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Token } from '../../services/bopomofo-parser.service';

export type DisplayMode = 'chinese' | 'bopomofo' | 'both';

// Bopomofo tone marks (U+02CA ˊ, U+02C7 ˇ, U+02CB ˋ, U+02D9 ˙)
const TONES = new Set(['ˊ', 'ˇ', 'ˋ', '˙']);

@Component({
    selector: 'app-script-view',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './script-view.component.html',
    styleUrl: './script-view.component.css',
})
export class ScriptViewComponent {
    @Input() lines: Token[][] = [];
    @Input() mode: DisplayMode = 'both';

    isBullet(token: Token): boolean {
        return token.char === '•';
    }

    /** Returns the bopomofo without the trailing tone mark */
    getBase(bopo: string): string {
        const last = bopo[bopo.length - 1];
        return TONES.has(last) ? bopo.slice(0, -1) : bopo;
    }

    /** Returns only the tone mark, or '' if none */
    getTone(bopo: string): string {
        const last = bopo[bopo.length - 1];
        return TONES.has(last) ? last : '';
    }

    /** True if the tone mark is ˙ (neutral, goes ABOVE the phonetics) */
    isDotTone(bopo: string): boolean {
        return bopo[bopo.length - 1] === '˙';
    }
}
