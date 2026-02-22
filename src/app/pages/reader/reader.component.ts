import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
import { ScriptLoaderService } from '../../services/script-loader.service';
import { BopomofoParserService, Token } from '../../services/bopomofo-parser.service';
import { ScriptViewComponent, DisplayMode } from '../../components/script-view/script-view.component';

@Component({
    selector: 'app-reader',
    standalone: true,
    imports: [CommonModule, RouterModule, ScriptViewComponent],
    templateUrl: './reader.component.html',
    styleUrl: './reader.component.css',
})
export class ReaderComponent implements OnInit {
    lines = signal<Token[][]>([]);
    mode = signal<DisplayMode>('both');
    loading = signal(true);
    error = signal('');
    title = signal('');
    isLightTheme = signal(false);
    isCompactMode = signal(false);

    readonly modes: { key: DisplayMode; label: string }[] = [
        { key: 'chinese', label: '國字' },
        { key: 'bopomofo', label: '注音' },
        { key: 'both', label: '雙顯' },
    ];

    constructor(
        private route: ActivatedRoute,
        private loader: ScriptLoaderService,
        private parser: BopomofoParserService
    ) { }

    ngOnInit() {
        const file = this.route.snapshot.paramMap.get('file') ?? '';
        this.title.set(decodeURIComponent(file).replace('.md', ''));
        this.loader.loadScript(file).subscribe({
            next: (text) => {
                this.lines.set(this.parser.parseText(text));
                this.loading.set(false);
            },
            error: () => {
                this.error.set('無法載入稿件');
                this.loading.set(false);
            },
        });
    }

    setMode(m: DisplayMode) {
        this.mode.set(m);
    }

    toggleTheme() {
        this.isLightTheme.update(v => !v);
        if (this.isLightTheme()) {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
    }

    toggleCompact() {
        this.isCompactMode.update(v => !v);
        if (this.isCompactMode()) {
            document.body.classList.add('compact-mode');
        } else {
            document.body.classList.remove('compact-mode');
        }
    }
}
