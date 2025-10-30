package com.example.recipe_api;

import java.util.List;

public record RecipeResponse(List<RecipeItem> recipes) {}
