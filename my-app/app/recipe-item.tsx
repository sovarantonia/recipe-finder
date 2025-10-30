export default interface RecipeItem {
    id: string;
    title: string;
    ingredients: string[];
    instructions: string[];
    estimatedTime: number;
}