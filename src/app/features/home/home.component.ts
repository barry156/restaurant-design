import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../core/services/supabase.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  constructor(
    public supabase: SupabaseService,
    private router: Router
  ) {}

  ngOnInit() {
    console.log('Home component loaded');
  }

  async handleSignOut() {
    await this.supabase.signOut();
    this.router.navigate(['/']);
  }
}
