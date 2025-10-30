import { useState } from 'react';
import { getRecipes, regenerateRecipes } from '../../app/api';
import RecipeItem from '../../app/recipe-item';
import Card from './card';
import RecipeSearchBar from './search-bar';

import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import RecipeModal from './recipe-modal';

export default function ViewRecipes() {
  const [items, setItems] = useState<RecipeItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<RecipeItem | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setSearchQuery(query);
    try {
      const data = await getRecipes(query);
      setItems(data.recipes);
    } catch (e: any) {
      setError(e.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const onDislikeButtonClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await regenerateRecipes(searchQuery);
      setItems(data.recipes);
    } catch (e: any) {
      setError(e.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const handleRecipeSelected = (recipe: RecipeItem) => {
    setModalVisible(true);
    setSelectedRecipe(recipe);
  }

  return (
    <View style={styles.container}>
      <RecipeSearchBar onSearch={handleSearch} />

      {loading && <ActivityIndicator style={styles.indicator} />}

      {error && (
        <Text >
          {error}
        </Text>
      )}


      {items.length > 0 && (
        <>
          <Text style={styles.heading}>
            Suggested recipes
          </Text>

          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <Card recipe={item} onItemClick={(item) => handleRecipeSelected(item)} />}
            contentContainerStyle={styles.card}
          />
          <View>

            <Pressable
              onPress={onDislikeButtonClick}
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>I don`t like these</Text>
            </Pressable>
          </View>

        </>
      )}

      {modalVisible && selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setModalVisible(false)}
        />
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
  card: {
    paddingVertical: 8
  },
  button: {
    backgroundColor: '#f44336',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 16,
    width: 220,
  },
  buttonPressed: {
    backgroundColor: 'rgba(244, 67, 54, 0.8)',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    margin: 10,
    marginBottom: 5
  },
  indicator: {
    marginTop: 16,
    fontSize: 50,
  }
});