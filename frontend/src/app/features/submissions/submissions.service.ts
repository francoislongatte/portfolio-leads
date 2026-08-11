import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Submission } from './submission.model';

const API_URL = `${environment.apiUrl}/submissions`;

@Injectable({ providedIn: 'root' })
export class SubmissionsService {
  private readonly http = inject(HttpClient);

  list() {
    return this.http.get<Submission[]>(API_URL);
  }

  setContacted(id: number, contacted: boolean) {
    return this.http.patch<Submission>(`${API_URL}/${id}`, { contacted });
  }
}
