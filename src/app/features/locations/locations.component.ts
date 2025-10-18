import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SupabaseService } from '../../core/services/supabase.service';

interface Location {
  id: number;
  name: string;
  city: string;
  address: string;
  phone: string;
  image: string;
}

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent {
  constructor(
    public supabase: SupabaseService,
    private router: Router
  ) {}

  locations: Location[] = [
    {
      id: 1,
      name: 'Restaurant Saarbrücken',
      city: 'Saarbrücken',
      address: 'Mainzer Str. 123, 66121 Saarbrücken',
      phone: '+49 681 1234567',
      image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      name: 'Restaurant Trier',
      city: 'Trier',
      address: 'Domfreihof 1, 54290 Trier',
      phone: '+49 651 987654',
      image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      name: 'Restaurant Kaiserslautern',
      city: 'Kaiserslautern',
      address: 'Stiftsplatz 5, 67655 Kaiserslautern',
      phone: '+49 631 555789',
      image: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  async handleSignOut() {
    await this.supabase.signOut();
    this.router.navigate(['/']);
  }
}
