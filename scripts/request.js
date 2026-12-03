// TheMealDB API endpoints
const randomRecipeURL = "https://www.themealdb.com/api/json/v1/1/random.php";
const lookupByIdURL = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";
const categoriesURL = "https://www.themealdb.com/api/json/v1/1/categories.php";
const searchURL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
const filterByCategoryURL = "https://www.themealdb.com/api/json/v1/1/filter.php?c=";
const areasListURL = "https://www.themealdb.com/api/json/v1/1/list.php?a=list";
const filterByAreaURL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=";

// Fetch JSON with retry (5 attempts, 1s apart).
// Returns the parsed data, or null if every attempt fails.
async function fetchJsonWithRetry(url, maxAttempts = 5) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error(`Attempt ${attempt} failed:`, error);
            if (attempt < maxAttempts) {
                console.log("Retrying...");
                await new Promise((resolve) => setTimeout(resolve, 1000));
            }
        }
    }
    console.error("Failed after max attempts.");
    return null;
}

// Get a random recipe
export async function getRandomRecipe() {
    const data = await fetchJsonWithRetry(randomRecipeURL);
    return data?.meals?.length ? data.meals[0] : null;
}

// Get a full recipe by its ID (idMeal) - includes instructions, ingredients, measures.
// The lookup endpoint returns {"meals": null} when the id does not exist.
export async function getRecipeById(id) {
    const data = await fetchJsonWithRetry(`${lookupByIdURL}${encodeURIComponent(id)}`);
    return data?.meals?.length ? data.meals[0] : null;
}

// Get all meal categories
export async function getCategories() {
    const data = await fetchJsonWithRetry(categoriesURL);
    return data?.categories?.length ? data.categories : null;
}

// Get recipes that belong to a category (e.g. "Beef", "Dessert").
// Returns [] when the category has no recipes, null on request failure.
export async function getRecipesByCategory(category) {
    const data = await fetchJsonWithRetry(`${filterByCategoryURL}${encodeURIComponent(category)}`);
    if (!data) return null;
    return data.meals ?? [];
}

// Get all cuisines/countries (areas).
// Each entry is { strArea: "Turkish", strCountry: "Turkey" } — the strArea
// adjective pairs with the strCountry name (e.g. "Argentine" · "Argentina").
export async function getAreas() {
    const data = await fetchJsonWithRetry(areasListURL);
    return data?.meals?.length ? data.meals : null;
}

// Get recipes that come from a country/cuisine.
// The filter endpoint expects the country name (strCountry, e.g. "Turkey",
// "Argentina", "United States") — not the strArea adjective.
// Returns [] when the area has no recipes, null on request failure.
export async function getRecipesByArea(country) {
    const data = await fetchJsonWithRetry(`${filterByAreaURL}${encodeURIComponent(country)}`);
    if (!data) return null;
    return data.meals ?? [];
}

// Search recipes by name.
// Returns [] when nothing matches, null on request failure.
export async function searchRecipes(query) {
    const data = await fetchJsonWithRetry(`${searchURL}${encodeURIComponent(query)}`);
    if (!data) return null;
    return data.meals ?? [];
}
