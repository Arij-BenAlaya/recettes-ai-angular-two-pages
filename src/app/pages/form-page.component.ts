import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../api.service';
import { StateService } from '../state.service';
import { Router } from '@angular/router';
import { RecipesRequest } from '../types';

@Component({
  standalone: true,
  selector: 'app-form-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-page.component.html'
})
export class FormPageComponent {
  loading = signal(false);
  contraintesOptions = ['halal','vegan','sans lactose','sans gluten'];

  form = this.fb.group({
    ingredientsText: ['', Validators.required],
    materielText: [''],
    contraintes: [[] as string[]],
    objectif_nutritionnel: [''],
    temps_max: [10],
    langue: ['fr']
  });

  constructor(private fb: FormBuilder, private api: ApiService, public state: StateService, private router: Router){
    this.api.health().subscribe(h => this.state.health.set(h));
  }

  private list(s: string): string[]{ return (s||'').split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean); }

  toggleConstraint(c: string, checked: boolean){
    const cur = (this.form.value.contraintes || []) as string[];
    this.form.patchValue({ contraintes: checked ? [...cur, c] : cur.filter(x=>x!==c) });
  }

  warmup(){ this.api.warmup().subscribe(); }

  submit(){
    if (this.form.invalid) return;
    const v = this.form.value;
    const payload: RecipesRequest = {
      ingredients: this.list(v.ingredientsText||''),
      materiel: this.list(v.materielText||''),
      contraintes: (v.contraintes||[]) as string[],
      objectif_nutritionnel: v.objectif_nutritionnel||undefined,
      temps_max: v.temps_max??undefined,
      langue: v.langue||'fr'
    };
    if (!payload.ingredients.length){ alert('Ajoute au moins un ingrédient'); return; }
    this.loading.set(true);
    this.api.generate(payload).subscribe({
      next: res => { this.loading.set(false); this.state.set(payload, res); this.router.navigate(['/results']); },
      error: err => { this.loading.set(false); alert(err?.error?.detail || 'Erreur'); }
    });
  }
}
