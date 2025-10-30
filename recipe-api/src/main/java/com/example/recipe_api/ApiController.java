package com.example.recipe_api;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin()
public class ApiController {
    private final ChatService service;

    @Autowired
    public ApiController(ChatService service) {
        this.service = service;
    }

    @PostMapping(produces = "application/json", consumes = "application/json")
    public RecipeResponse generate(@RequestBody String prompt) {
        return service.chat(prompt);
    }

    @PostMapping(produces = "application/json", consumes = "application/json", path = "/regenerate")
    public RecipeResponse regenerateRecipes(@RequestBody String prompt) {
        return service.getOtherRecipes(prompt);
    }
}
