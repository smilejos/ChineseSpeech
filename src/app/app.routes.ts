import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ReaderComponent } from './pages/reader/reader.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'reader/:file', component: ReaderComponent },
    { path: '**', redirectTo: '' },
];
