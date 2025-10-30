package com.example.recipe_api;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class ChatService {

    private final ChatClient chatClient;

    public ChatService(ChatClient.Builder chatClientBuilder) {
        this.chatClient = chatClientBuilder.build();
    }

    public RecipeResponse chat(String message) {
        String system = """
            You are a recipe generator.
            Return STRICT JSON ONLY with the exact shape:
            {
              "recipes": [
                {
                  "id": "string",
                  "title": "string",
                  "ingredients": ["string"],
                  "instructions": ["string"],
                  "estimatedTime": 0
                }
              ]
            }
            No markdown, no code fences, no extra text.
            """;

        return chatClient
                .prompt()
                .system(system)
                .user(message)
                .call()
                .entity(RecipeResponse.class);
    }

    public RecipeResponse getOtherRecipes(String message) {
        message = message.concat(".Did not like previous recipes. " +
                "Generate others using the same requirements from previous request.");
        String system = """
            You are a recipe generator.
            User did not like previous generated recipes.
            Generate other recipes using the same requirements from previous request.
            Return STRICT JSON ONLY with the exact shape:
            {
              "recipes": [
                {
                  "id": "string",
                  "title": "string",
                  "ingredients": ["string"],
                  "instructions": ["string"],
                  "estimatedTime": 0
                }
              ]
            }
            No markdown, no code fences, no extra text.
            """;

        return chatClient
                .prompt()
                .system(system)
                .user(message)
                .call()
                .entity(RecipeResponse.class);
    }
}
