
interface Meal {
    id?: string;
    typeOfMeal: 'Breakfast' | 'Snack' | 'Lunch' | 'Dinner';
    desc: string;
    calories: number;
};


interface MealAPI {
    [id: string]: Meal;
}