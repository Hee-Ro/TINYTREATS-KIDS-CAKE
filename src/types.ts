export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  category: "Pantry & Baking" | "Fruit & Fresh" | "Dairy & Alternatives" | "Nuts & Seeds";
}

export interface SubstitutionGuide {
  original: string;
  substitute: string;
  ratio: string;
  whyItWorks: string;
}

export interface NutritionalInfo {
  calories: number;
  protein: number; // in g
  carbs: number; // in g
  fat: number; // in g
  fiber: number; // in g
  naturallySweetSugar: number; // in g (amount of sugar from whole fruit / dates)
  addedSugar: number; // in g (always 0! It's a sugar-free app)
}

export interface Recipe {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: "Fruity & Fresh" | "Fudgy & Rich" | "Bite-Sized Bakes" | "Cold-Set Treats";
  imageUrl: string;
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  suitableAge: string;
  sweetenerType: string;
  ingredients: Ingredient[];
  instructions: string[];
  nutritionalInfo: NutritionalInfo;
  substitutions: SubstitutionGuide[];
  bakerTips: string[];
  difficulty: "Easy Peasy" | "Friendly Baker" | "Showstopper";
}

export type MealType = "Morning Snack" | "Afternoon Treat" | "Birthday/Party" | "Weekend Fun";

export interface PlannedActivity {
  id: string;
  recipeId: string;
  mealType: MealType;
  portions: number;
  notes: string;
}

export interface WeeklyPlan {
  [day: string]: PlannedActivity[];
}

export interface CustomGroceryItem {
  id: string;
  name: string;
  amount: string;
  category: Ingredient["category"] | "Other";
  checked: boolean;
}
