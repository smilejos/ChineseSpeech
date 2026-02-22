import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ScriptEntry {
  title: string;
  file: string;
}

@Injectable({ providedIn: 'root' })
export class ScriptLoaderService {
  private base = 'assets/scripts';

  constructor(private http: HttpClient) {}

  getIndex(): Observable<ScriptEntry[]> {
    return this.http.get<ScriptEntry[]>(`${this.base}/index.json`);
  }

  loadScript(filename: string): Observable<string> {
    return this.http.get(`${this.base}/${encodeURIComponent(filename)}`, {
      responseType: 'text',
    });
  }
}
