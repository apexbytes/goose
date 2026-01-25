import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminStats } from '@app/core/models/stats.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  stats: AdminStats = {
    counts: {
      users: 154,
      blogs: 42,
      projects: 12,
      testimonials: 28,
      comments: 350,
      system_errors: 3
    },
    changePct: {
      users: 12.5,
      blogs: 5.2,
      projects: 0,
      testimonials: 8.4,
      comments: 22.1
    },
    windowDays: 30
  };

  // Helper to get entries for the generic stats grid
  get statEntries() {
    return [
      { label: 'Users', count: this.stats.counts.users, pct: this.stats.changePct.users, icon: 'ph-users' },
      { label: 'Blogs', count: this.stats.counts.blogs, pct: this.stats.changePct.blogs, icon: 'ph-article' },
      { label: 'Projects', count: this.stats.counts.projects, pct: this.stats.changePct.projects, icon: 'ph-projector-screen' },
      { label: 'Testimonials', count: this.stats.counts.testimonials, pct: this.stats.changePct.testimonials, icon: 'ph-quotes' }
    ];
  }
}