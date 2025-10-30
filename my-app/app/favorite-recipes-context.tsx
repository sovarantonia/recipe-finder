import { createContext, useContext, useState } from "react";
import { FavoriteRecipesType } from "./favorite-recipes-type";
import RecipeItem from "./recipe-item";

export const RecipesContext = createContext<FavoriteRecipesType | null>(null);

export default function FavoriteRecipesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<Record<string, RecipeItem>>({});

    const handleFavorites = (recipe: RecipeItem) => {
        setFavorites(prev => {
            if (prev[recipe.id]) {
                const { [recipe.id]: _, ...rest } = prev;
                return rest;
            }

            return { ...prev, [recipe.id]: recipe };
        });
    }

    const isFavorite = (recipe: RecipeItem) => {
        if (favorites[recipe.id]) {
            return true;
        }
        return false;
    }

    return (
        <RecipesContext.Provider value={{favorites, setFavorites, handleFavorites, isFavorite}}>
            {children}
        </RecipesContext.Provider>  
    )
}

export const useRecipes = () => {
  const context = useContext(RecipesContext);
  if (!context) {
    throw new Error('useRecipes must be used within <FavoriteRecipesProvider>');
  }
  return context;
};