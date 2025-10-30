import { Pressable, StyleSheet, Text, View } from 'react-native';

import RecipeItem from "../../app/recipe-item";
import FavoriteButton from './favorite-button';

export default function Card({ recipe, onItemClick }: { recipe: RecipeItem, onItemClick: (recipe: RecipeItem) => void }) {
    return (
        <Pressable onPress={() => onItemClick(recipe)} style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}>
            <View style={styles.header}>
                <Text style={styles.title}>{recipe.title}</Text>
                <FavoriteButton recipe={recipe} />
            </View>
            <Text style={styles.time}>{recipe.estimatedTime} min.</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        flexShrink: 1,
        paddingRight: 10,
    },
    time: {
        fontSize: 14,
        fontWeight: '500',
        color: '#777',
    },
});
