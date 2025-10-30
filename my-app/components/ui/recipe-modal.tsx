import { Ionicons } from "@expo/vector-icons";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import RecipeItem from "@/app/recipe-item";
import FavoriteButton from "./favorite-button";


export default function RecipeModal({ recipe, onClose }: { recipe: RecipeItem, onClose: () => void }) {
    return (
        <Modal visible animationType="slide" onRequestClose={onClose}>
            <View style={styles.container}>

                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Ionicons name="close-outline" size={36} color="#9c2727ff" />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.title}>{recipe.title}</Text>
                    <FavoriteButton recipe={recipe} />
                </View>

                <Text style={styles.time}>{recipe.estimatedTime} min.</Text>

                <Text style={styles.sectionTitle}>Ingredients:</Text>
                {recipe.ingredients.map((ingredient, index) => (
                    <Text key={index} style={styles.item}>
                        • {ingredient}
                    </Text>
                ))}

                <Text style={styles.sectionTitle}>Instructions:</Text>
                {recipe.instructions.map((step, index) => (
                    <Text key={index} style={styles.item}>
                        {index + 1}. {step}
                    </Text>
                ))}
            </View>
        </Modal>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 80,             
        backgroundColor: '#fff',
    },
    closeButton: {
        position: 'absolute',
        top: 40,                    
        right: 20,
        zIndex: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
        marginTop: 50
    },
    title: {
        flexShrink: 1,
        fontSize: 24,
        fontWeight: '700',
        color: '#333',
        paddingRight: 12,
    },
    time: {
        fontSize: 16,
        color: '#777',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        marginTop: 20,
        marginBottom: 8,
        color: '#4A90E2',
    },
    item: {
        fontSize: 16,
        color: '#444',
        marginBottom: 4,
    },
});
