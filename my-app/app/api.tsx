export async function getRecipes(prompt: string) {
    try {
        const response = await fetch("http://localhost:8080/api", {
            method: "POST",
            body: prompt,
            headers: {
                 "Content-Type": "application/json",
            }
        });
        if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
    }
    catch (error: any) {
    console.error(error.message);
  }
}

export async function regenerateRecipes(searchQuery: string) {
    try {
        const response = await fetch("http://localhost:8080/api/regenerate", {
            method: "POST",
            headers: {
                 "Content-Type": "application/json",
            },
            body: searchQuery
        });
        if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
    }
    catch (error: any) {
    console.error(error.message);
  }
}