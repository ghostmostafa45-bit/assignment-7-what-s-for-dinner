// The recipes used on this page
const recipes = [
    {
        name: "French Onion Soup",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
        rating: "4.7",
        reviews: "(267 reviews)",
        difficulty: "Intermediate",
        cuisine: "Mediterranean",
        description: "Rich beef broth with caramelized onions and melted cheese",
        prep: "15 min",
        cook: "60 min",
        servings: "4 people",
        ingredients: [
            "4 large yellow onions, thinly sliced",
            "4 cups beef broth",
            "2 tbsp butter",
            "1 baguette, sliced",
            "1 cup grated Gruyère cheese",
            "Salt, pepper and fresh thyme"
        ],
        instructions: [
            "Melt the butter in a large pot over medium heat.",
            "Add the onions and cook slowly until they become soft and golden.",
            "Pour in the beef broth, add thyme and let the soup simmer.",
            "Serve in bowls with toasted bread and melted Gruyère cheese."
        ],
        nutrition: [
            ["Calories", "320 kcal"],
            ["Protein", "14g"],
            ["Carbs", "38g"],
            ["Fat", "12g"]
        ],
        tips: [
            "Patience is key - don't rush the onion caramelization",
            "Use good quality beef broth for best flavor",
            "Gruyère can be substituted with Swiss cheese",
            "Watch carefully when broiling to avoid burning"
        ]
    },
    {
        name: "Margherita Pizza",
        image: "https://www.artsbakeryglendale.com/cdn/shop/files/IRV02597_2000x.jpg?v=1745098075",
        rating: "4.9",
        reviews: "(512 reviews)",
        difficulty: "Easy",
        cuisine: "Italian",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        prep: "90 min",
        cook: "12 min",
        servings: "2 people",
        ingredients: [
            "1 pizza dough",
            "1/2 cup tomato sauce",
            "150g fresh mozzarella",
            "Fresh basil leaves",
            "1 tbsp olive oil",
            "Salt and black pepper"
        ],
        instructions: [
            "Preheat the oven to its highest temperature.",
            "Roll the pizza dough into a thin round shape.",
            "Spread the tomato sauce over the dough.",
            "Add mozzarella and bake until the crust is golden. Finish with basil."
        ],
        nutrition: [
            ["Calories", "285 kcal"],
            ["Protein", "13g"],
            ["Carbs", "33g"],
            ["Fat", "11g"]
        ],
        tips: [
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture"
        ]
    },
    {
        name: "Caesar Salad",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=900&q=85",
        rating: "4.4",
        reviews: "(198 reviews)",
        difficulty: "Easy",
        cuisine: "Mediterranean",
        description: "Classic salad with crispy romaine and creamy dressing",
        prep: "15 min",
        cook: "0 min",
        servings: "2 people",
        ingredients: [
            "1 large romaine lettuce",
            "1/2 cup croutons",
            "1/3 cup grated parmesan",
            "3 tbsp Caesar dressing",
            "1 tsp lemon juice",
            "Black pepper to taste"
        ],
        instructions: [
            "Wash and dry the romaine lettuce leaves.",
            "Cut the lettuce into bite-sized pieces.",
            "Add the Caesar dressing and toss until everything is coated.",
            "Top with croutons, parmesan and a little black pepper."
        ],
        nutrition: [
            ["Calories", "240 kcal"],
            ["Protein", "9g"],
            ["Carbs", "18g"],
            ["Fat", "15g"]
        ],
        tips: [
            "Use cold, crisp lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve"
        ]
    }
];

// Find the recipe to show after the page reloads
let recipeNumber = sessionStorage.getItem("recipeNumber");

if (recipeNumber === null) {
    recipeNumber = 0;
} else {
    recipeNumber = Number(recipeNumber);
}

const recipe = recipes[recipeNumber];

// Put the recipe information on the page
document.getElementById("recipe-image").src = recipe.image;
document.getElementById("recipe-image").alt = recipe.name;
document.getElementById("rating").textContent = recipe.rating;
document.getElementById("reviews").textContent = recipe.reviews;
document.getElementById("difficulty").textContent = recipe.difficulty;
document.getElementById("cuisine").textContent = recipe.cuisine;
document.getElementById("recipe-title").textContent = recipe.name;
document.getElementById("description").textContent = recipe.description;
document.getElementById("prep-time").textContent = recipe.prep;
document.getElementById("cook-time").textContent = recipe.cook;
document.getElementById("servings").textContent = recipe.servings;

// Show the extended preparation warning for recipes that take a long time
if (recipe.name === "Caesar Salad") {
    document.getElementById("warning").style.display = "none";
} else {
    document.getElementById("warning").style.display = "flex";
}

// Add the ingredients to the list
const ingredientList = document.getElementById("ingredient-list");
document.getElementById("ingredient-total").textContent = recipe.ingredients.length + " items";

for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientList.innerHTML +=
        '<li><input type="checkbox"> <span>' + recipe.ingredients[i] + '</span></li>';
}

// Add the cooking steps
const instructionList = document.getElementById("instruction-list");

for (let i = 0; i < recipe.instructions.length; i++) {
    instructionList.innerHTML +=
        '<li><span class="step-number">' + (i + 1) + '</span><p>' +
        recipe.instructions[i] + '</p></li>';
}

// Add the nutrition information
const nutritionList = document.getElementById("nutrition-list");

for (let i = 0; i < recipe.nutrition.length; i++) {
    nutritionList.innerHTML +=
        '<div><span>' + recipe.nutrition[i][0] + '</span><strong>' +
        recipe.nutrition[i][1] + '</strong></div>';
}

// Add the chef's tips
const tipsList = document.getElementById("tips-list");

for (let i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML +=
        '<li><span class="tip-check">✓</span>' + recipe.tips[i] + '</li>';
}

// Switch between the recipe tabs
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
        for (let j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove("active");
            tabContents[j].classList.remove("active");
        }

        tabs[i].classList.add("active");

        const tabName = tabs[i].getAttribute("data-tab");
        document.getElementById(tabName).classList.add("active");
    });
}

// Pick another meal, save its number, then reload the page
document.getElementById("another-button").addEventListener("click", function () {
    let nextRecipe = recipeNumber + 1;

    if (nextRecipe >= recipes.length) {
        nextRecipe = 0;
    }

    sessionStorage.setItem("recipeNumber", nextRecipe);
    location.reload();
});
