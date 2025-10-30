import RecipeItem from "./recipe-item";

export interface FavoriteRecipesType {
    favorites: Record<string, RecipeItem>,
    setFavorites: React.Dispatch<React.SetStateAction<Record<string, RecipeItem>>>,
    handleFavorites: (recipe: RecipeItem) => void;
    isFavorite: (recipe: RecipeItem) => boolean;  
}