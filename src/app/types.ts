export interface RecipesRequest {
  ingredients: string[];
  contraintes?: string[];
  materiel?: string[];
  objectif_nutritionnel?: string | null;
  temps_max?: number | null;
  langue?: string;
}
export interface RecipeVariant {
  title: string;
  time_minutes: number;
  ingredients: string[];
  steps: string[];
  rationale: string;
}
export interface RecipesResponse {
  simple: RecipeVariant;
  creative: RecipeVariant;
  express: RecipeVariant;
  substitutions: Record<string, string[]>;
  warnings: string[];
}
export interface HealthResponse {
  status: string;
  provider: string;
  model: string;
  ollama?: number | string;
}
