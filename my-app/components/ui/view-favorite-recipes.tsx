import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useRecipes } from "../../app/favorite-recipes-context";
import RecipeItem from "../../app/recipe-item";
import Card from "./card";
import RecipeModal from "./recipe-modal";

export default function ViewFavoriteRecipes() {
    const { favorites } = useRecipes();
    const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const handleRecipeSelected = (recipe: RecipeItem) => {
        setModalVisible(true);
        setSelectedRecipe(recipe);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Favorites</Text>

            {Object.keys(favorites).length !== 0 ? (
                <FlatList
                    data={Object.values(favorites)}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Card recipe={item} onItemClick={(item) => handleRecipeSelected(item)} />
                    )}
                    contentContainerStyle={{ paddingVertical: 8 }}
                />
            ) : (
                <Text style={styles.emptyText}>Add recipes to favorites</Text>
            )}

            {modalVisible && selectedRecipe && (
                <RecipeModal recipe={selectedRecipe} onClose={() => setModalVisible(false)} />
            )}
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 5,
        paddingTop: 20,
    },
    heading: {
        fontSize: 28,
        fontWeight: '700',
        color: '#333',
        marginBottom: 5,
        margin: 20,
        marginLeft: 35
    },
    emptyText: {
        fontSize: 16,
        color: '#777',
        textAlign: 'center',
        marginTop: 40,
        fontStyle: 'italic',
    },
});
