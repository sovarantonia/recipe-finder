package com.example.recipe_api;

import java.util.List;

public record RecipeItem(
        String id,
        String title,
        List<String> ingredients,
        List<String> instructions,
        Integer estimatedTime
) {}