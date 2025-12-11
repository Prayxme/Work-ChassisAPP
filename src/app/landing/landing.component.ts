import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

@Component({
  selector: 'app-landing',
  imports: [CommonModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  constructor(private router: Router) {}

  navigateToUpload() {
    this.router.navigate(['/upload']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }
}
