import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StateService } from '../state.service';

@Component({
  standalone: true,
  selector: 'app-results-page',
  imports: [CommonModule],
  templateUrl: './results-page.component.html'
})
export class ResultsPageComponent {
  constructor(public state: StateService, private router: Router){}
  back(){ this.router.navigate(['/']); }
}
