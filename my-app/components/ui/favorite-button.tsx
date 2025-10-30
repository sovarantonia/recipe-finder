import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from "react-native";
import { useRecipes } from "../../app/favorite-recipes-context";
import RecipeItem from "../../app/recipe-item";

export default function FavoriteButton({ recipe }: { recipe: RecipeItem }) {
    
    const { handleFavorites, isFavorite } = useRecipes();
    return (
        <Pressable
            onPress={() => handleFavorites(recipe)}
            style={({ pressed }) => [
                styles.iconContainer,
                pressed && { opacity: 0.7 },
            ]}
        >

            <Ionicons
                name={isFavorite(recipe) ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite(recipe) ? '#783495ff' : '#555'}
                hitSlop={10}
            />
        </Pressable>

    );

}

const styles = StyleSheet.create({
    iconContainer: {
        borderRadius: 20,
    },
});