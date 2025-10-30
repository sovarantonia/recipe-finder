import { useState } from "react";
import { StyleSheet } from "react-native";
import { Searchbar } from 'react-native-paper';

export default function RecipeSearchBar({ onSearch }: { onSearch: (query: string) => void }) {
    const [query, setQuery] = useState('');
    const submit = () => query.trim() && onSearch(query);
    return (
        <Searchbar
            placeholder="Search recipes..."
            placeholderTextColor='#333'
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={submit}
            onIconPress={submit}
            style={styles.searchbar}
            inputStyle={styles.searchInput}
        />
    );
}

const styles = StyleSheet.create({
    searchbar: {
        margin: 10,
        marginBottom: 20,
        borderRadius: 15,
        elevation: 2,
        borderWidth: 0.5,
        borderColor: '#333',
        backgroundColor: '#f7f7f7ff'
    },
    searchInput: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
});