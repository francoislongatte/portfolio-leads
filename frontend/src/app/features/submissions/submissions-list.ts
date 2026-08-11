import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { Submission } from './submission.model';
import { SubmissionsService } from './submissions.service';
import { AuthService } from '../../core/auth/auth.service';

type StatusFilter = 'all' | 'pending' | 'contacted';

@Component({
  selector: 'app-submissions-list',
  imports: [...HlmTableImports, ...HlmBadgeImports, ...HlmButtonImports, ...HlmInputImports, FormsModule],
  templateUrl: './submissions-list.html',
})
export class SubmissionsList {
  private readonly submissionsService = inject(SubmissionsService);
  protected readonly authService = inject(AuthService);

  protected readonly submissions = signal<Submission[]>([]);
  protected readonly loading = signal(true);

  protected readonly search = signal('');
  protected readonly statusFilter = signal<StatusFilter>('all');

  protected readonly filteredSubmissions = computed(() => {
    const term = this.search().trim().toLowerCase();
    const status = this.statusFilter();

    return this.submissions().filter((submission) => {
      if (status === 'pending' && submission.contacted) return false;
      if (status === 'contacted' && !submission.contacted) return false;

      if (!term) return true;
      return (
        submission.nom.toLowerCase().includes(term) ||
        submission.telephone.toLowerCase().includes(term) ||
        (submission.email?.toLowerCase().includes(term) ?? false)
      );
    });
  });

  constructor() {
    this.submissionsService.list().subscribe((submissions) => {
      this.submissions.set(submissions);
      this.loading.set(false);
    });
  }

  protected setStatusFilter(status: StatusFilter): void {
    this.statusFilter.set(status);
  }

  protected toggleContacted(submission: Submission): void {
    this.submissionsService.setContacted(submission.id, !submission.contacted).subscribe((updated) => {
      this.submissions.update((list) => list.map((s) => (s.id === updated.id ? updated : s)));
    });
  }
}
