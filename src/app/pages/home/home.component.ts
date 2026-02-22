import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ScriptLoaderService, ScriptEntry } from '../../services/script-loader.service';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
    scripts = signal<ScriptEntry[]>([]);
    loading = signal(true);
    error = signal('');

    constructor(private loader: ScriptLoaderService) { }

    ngOnInit() {
        this.loader.getIndex().subscribe({
            next: (data) => {
                this.scripts.set(data);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('無法載入稿件清單');
                this.loading.set(false);
                console.error(err);
            },
        });
    }
}
