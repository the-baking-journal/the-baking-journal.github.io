
const recipes = [
  {
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Brown butter chocolate chip cookies with a hint of cinnamon.",
    ingredients: [
      "168 g unsalted butter",
      "1 cup packed light brown sugar",
      "¼ cup granulated sugar",
      "1 large egg + 1 large egg yolk, room temperature",
      "1 tbsp pure vanilla extract",
      "1¾ cups all-purpose flour",
      "¾ tsp baking soda",
      "¾ tsp salt",
      "1 tsp cinnamon",
      "1¼ cups semisweet or bittersweet chocolate chips",
      "Flaky sea salt, for sprinkling (optional)"
    ],
    instructions: [
      "Place the butter in a saucepan over medium-low heat. Stir regularly until it turns golden brown and smells nutty, about 5–7 minutes. Let it cool for about 5 minutes.",
      "Mix the brown butter, brown sugar and granulated sugar together.",
      "Add the egg, extra egg yolk and vanilla. Mix well.",
      "Add the flour, baking soda, salt and cinnamon. Fold until just combined. Do not overmix.",
      "Fold in the chocolate chips.",
      "Cover the dough and refrigerate for at least 1 hour, or overnight.",
      "Preheat the oven to 175°C and line baking sheets with parchment paper.",
      "Let the dough soften at room temperature until scoopable. Form equal-sized dough balls and space them about 5 cm apart.",
      "Bake for 12–13 minutes, until the edges are lightly golden and the centres are still soft.",
      "Sprinkle with flaky sea salt if desired. Let the cookies cool slightly before serving."
    ]
  },
  {
    name: "Cinnamon Rolls",
    category: "Breakfast",
    description: "Soft homemade cinnamon rolls with cream cheese frosting.",
    ingredients: [
      "2 cups whole milk, warm",
      "½ cup granulated sugar",
      "113 g unsalted butter, melted",
      "2¼ tsp active dry yeast",
      "5 cups all-purpose flour, divided",
      "1 tsp baking powder",
      "2 tsp kosher salt",
      "¾ cup light brown sugar",
      "170 g unsalted butter, softened",
      "2 tbsp ground cinnamon",
      "113 g cream cheese, softened",
      "28 g unsalted butter, melted (for frosting)",
      "4 tbsp milk",
      "1 tsp vanilla extract",
      "1 cup powdered sugar"
    ],
    instructions: [
      "Whisk together the warm milk, sugar and melted butter. The mixture should be warm, not hot.",
      "Sprinkle the yeast over the milk mixture, stir and let sit for about 10 minutes until foamy.",
      "Add 4 cups of flour and stir until just combined. Cover and let rise in a warm place for 1 hour, until nearly doubled.",
      "Butter two 9-inch round baking pans.",
      "Mix the brown sugar, softened butter and cinnamon together to make the filling.",
      "Add the remaining cup of flour, baking powder and salt to the dough. Stir, then knead for at least 10 minutes until smooth and no longer sticky.",
      "Roll the dough into a large rectangle about 1 cm thick.",
      "Spread the filling evenly over the dough.",
      "Roll the dough into a log, pinch the seam closed and trim the ends.",
      "Cut into evenly sized rolls. Place in the prepared pans, cover and let rise for 35–45 minutes.",
      "Preheat the oven to 180°C.",
      "Bake for 25–30 minutes, until golden brown.",
      "For the frosting, whisk together the cream cheese, melted butter, milk and vanilla. Gradually add the powdered sugar until smooth.",
      "Let the rolls cool for about 10 minutes, then drizzle with frosting."
    ]
  },
  {
    name: "Lemon Loaf",
    category: "Cakes",
    description: "A soft, bright lemon loaf inspired by the Starbucks favourite.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Perfect Cheesecake",
    category: "Cakes",
    description: "A creamy homemade cheesecake with a buttery crust.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Banana Bread Chocolate Chip Cookies",
    category: "Cookies",
    description: "A delicious combination of banana bread and chocolate chip cookies.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Cookie Dough Banana Bread",
    category: "Banana Bread",
    description: "Soft banana bread with cookie dough flavour.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Snickerdoodle Cookies",
    category: "Cookies",
    description: "Soft cinnamon-sugar cookies with a classic snickerdoodle flavour.",
    ingredients: [
      "1 cup unsalted butter, softened",
      "1½ cups granulated sugar",
      "2 large eggs",
      "2¾ cups all-purpose flour",
      "2 tsp cream of tartar",
      "1 tsp baking soda",
      "½ tsp salt",
      "3 tbsp granulated sugar, for coating",
      "2½ tsp ground cinnamon, for coating"
    ],
    instructions: [
      "Preheat the oven to 180°C and line baking trays with parchment paper.",
      "Cream together the softened butter and sugar until light and fluffy.",
      "Add the eggs and vanilla extract, mixing until combined.",
      "In a separate bowl, whisk together the flour, cream of tartar, baking soda and salt.",
      "Gradually add the dry ingredients to the butter mixture and mix until a dough forms.",
      "In a small bowl, mix the 3 tablespoons of sugar with the cinnamon.",
      "Roll the dough into balls, then roll each ball in the cinnamon-sugar mixture.",
      "Place the cookies on the prepared baking trays, leaving space between them.",
      "Bake for about 9–11 minutes, until the edges are set but the centres are still soft.",
      "Allow the cookies to cool on the tray before serving."
    ]
  },
  {
    name: "Cinnamon Roll Cookies",
    category: "Cookies",
    description: "Cookies inspired by cinnamon rolls, with sweet cinnamon flavour.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Biscoff Cookies",
    category: "Cookies",
    description: "Biscoff biscuit cookies with white chocolate chips.",
    ingredients: [
      "115 g softened unsalted butter",
      "½ cup brown sugar",
      "¼ cup white sugar",
      "1 egg",
      "1 tsp vanilla extract",
      "2¼ cups all-purpose flour",
      "1 tsp baking powder",
      "½ tsp salt",
      "Approximately 1 cup crushed Biscoff biscuits",
      "⅔ cup white chocolate chips"
    ],
    instructions: [
      "Preheat the oven to 175°C.",
      "Cream together the softened butter, brown sugar and white sugar.",
      "Add the egg and vanilla extract. Mix until combined.",
      "In a separate bowl, combine the flour, baking powder and salt.",
      "Gradually add the dry ingredients to the wet ingredients.",
      "Fold in the crushed Biscoff biscuits and white chocolate chips.",
      "Scoop the dough into balls and place them on a baking tray lined with parchment paper.",
      "Bake until the edges are set and lightly golden.",
      "Allow the cookies to cool before serving."
    ]
  },
  {
    name: "Chewy Blondies",
    category: "Desserts",
    description: "Rich, chewy blondies with a buttery brown sugar flavour.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Brown Butter Brownies",
    category: "Desserts",
    description: "Fudgy chocolate brownies made with nutty brown butter.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Chocolate Banana Bread",
    category: "Banana Bread",
    description: "Moist banana bread with rich chocolate flavour.",
    ingredients: [],
    instructions: []
  },
  {
    name: "Biscoff Banana Bread",
    category: "Banana Bread",
    description: "Soft banana bread with melted Biscoff and a Biscoff glaze.",
    ingredients: [
      "3 ripe bananas, mashed",
      "½ cup avocado oil",
      "1 cup brown sugar",
      "2 eggs",
      "¼ cup Greek yogurt",
      "1 tsp vanilla bean paste",
      "½ cup melted Biscoff",
      "2 cups all-purpose flour",
      "1 tsp baking soda",
      "1 tsp cinnamon",
      "Pinch of salt",
      "For the glaze:",
      "½ cup powdered sugar",
      "2 tbsp Biscoff",
      "2 tbsp heavy cream"
    ],
    instructions: [
      "Preheat the oven to 175°C. Grease and line a loaf pan.",
      "Mash the ripe bananas in a large bowl.",
      "Add the avocado oil, brown sugar, eggs, Greek yogurt, vanilla and melted Biscoff. Mix until combined.",
      "In a separate bowl, whisk together the flour, baking soda, cinnamon and salt.",
      "Gradually fold the dry ingredients into the wet ingredients. Do not overmix.",
      "Pour the batter into the prepared loaf pan.",
      "Bake for approximately 55–65 minutes, or until a toothpick inserted into the centre comes out clean or with a few moist crumbs.",
      "Allow the banana bread to cool before removing it from the pan.",
      "For the glaze, mix the powdered sugar, Biscoff and heavy cream until smooth.",
      "Drizzle the glaze over the cooled banana bread."
    ]
  },
  {
    name: "Apple Pie",
    category: "Pies",
    description: "A classic homemade apple pie with a buttery crust and cinnamon apple filling.",
    ingredients: [
      "For the crust:",
      "2½ cups all-purpose flour",
      "2 tbsp sugar",
      "1 tsp salt",
      "227 g unsalted butter, cold",
      "3–4 tbsp ice water",
      "1 egg, for egg wash",
      "Coarse sugar, optional",
      "For the filling:",
      "6–7 apples",
      "½ cup brown sugar",
      "3 tbsp flour",
      "1 tbsp lemon juice",
      "2 tsp vanilla",
      "2½ tsp cinnamon",
      "½ tsp ground ginger",
      "¼ tsp nutmeg",
      "¼ tsp salt"
    ],
    instructions: [
      "Combine the flour, sugar and salt. Cut in the cold butter until the mixture resembles coarse crumbs.",
      "Add the ice water gradually until the dough comes together. Divide into two portions, wrap and chill.",
      "Slice the apples and toss them with the brown sugar, flour, lemon juice, vanilla, cinnamon, ginger, nutmeg and salt.",
      "Roll out one portion of dough and place it into a 9-inch pie dish.",
      "Add the apple filling. Roll out the second portion and place it over the filling.",
      "Seal the edges and cut vents into the top crust.",
      "Brush with beaten egg and sprinkle with coarse sugar if desired.",
      "Chill the pie while the oven preheats to 190°C.",
      "Bake for about 1 hour, until the crust is golden and the filling is bubbling.",
      "Allow the pie to cool for at least 1 hour before slicing."
    ]
  }
];

// Create the recipe window
const overlay = document.createElement("div");
overlay.className = "recipe-overlay";
overlay.innerHTML = `
  <div class="recipe-window">
    <button class="recipe-close" aria-label="Close recipe">&times;</button>
    <div id="recipe-details"></div>
  </div>
`;
document.body.appendChild(overlay);

// Add the recipe window styling
const modalStyle = document.createElement("style");
modalStyle.textContent = `
  .recipe-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(40, 30, 25, 0.65);
    z-index: 9999;
    padding: 20px;
    overflow-y: auto;
    align-items: flex-start;
    justify-content: center;
  }
  .recipe-overlay.active {
    display: flex;
  }
  .recipe-window {
    background: #fffaf5;
    color: #49382f;
    width: 100%;
    max-width: 720px;
    margin: 30px auto;
    padding: 35px;
    border-radius: 18px;
    position: relative;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  }
  .recipe-close {
    position: absolute;
    top: 12px;
    right: 18px;
    border: none;
    background: none;
    color: #75564b;
    font-size: 32px;
    cursor: pointer;
  }
  .recipe-window h2 {
    color: #765346;
    margin-top: 0;
    padding-right: 30px;
  }
  .recipe-window h3 {
    color: #a66f78;
    margin-top: 25px;
  }
  .recipe-window li {
    margin-bottom: 10px;
    line-height: 1.6;
  }
  .recipe-window p {
    line-height: 1.6;
  }
  .recipe-card {
    cursor: pointer;
  }
  .recipe-card:focus {
    outline: 2px solid #c58d96;
    outline-offset: 4px;
  }
  @media (max-width: 600px) {
    .recipe-window {
      padding: 25px 20px;
      margin: 10px auto;
    }
  }
`;
document.head.appendChild(modalStyle);

const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search");
const recipeDetails = overlay.querySelector("#recipe-details");

// Show all recipe cards
function displayRecipes(recipeArray) {
  recipeList.innerHTML = "";

  recipeArray.forEach((recipe) => {
    const card = document.createElement("article");
    card.className = "recipe-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    card.innerHTML = `
      <div class="recipe-card-content">
        <p class="recipe-category">${recipe.category}</p>
        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>
        <span class="recipe-link">Explore recipe →</span>
      </div>
    `;

    card.addEventListener("click", () => openRecipe(recipe));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openRecipe(recipe);
      }
    });

    recipeList.appendChild(card);
  });
}

// Open a recipe
function openRecipe(recipe) {
  const ingredientsHTML = recipe.ingredients.length
    ? `
      <h3>Ingredients</h3>
      <ul>${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}</ul>
    `
    : `<p>The ingredients for this recipe will be added soon.</p>`;

  const instructionsHTML = recipe.instructions.length
    ? `
      <h3>Instructions</h3>
      <ol>${recipe.instructions.map(step => `<li>${step}</li>`).join("")}</ol>
    `
    : "";

  recipeDetails.innerHTML = `
    <p class="recipe-category">${recipe.category}</p>
    <h2>${recipe.name}</h2>
    <p>${recipe.description}</p>
    ${ingredientsHTML}
    ${instructionsHTML}
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close the recipe window
function closeRecipe() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

overlay.querySelector(".recipe-close").addEventListener("click", closeRecipe);

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    closeRecipe();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRecipe();
  }
});

// Search recipes by name or category
searchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.toLowerCase().trim();

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm) ||
    recipe.category.toLowerCase().includes(searchTerm) ||
    recipe.description.toLowerCase().includes(searchTerm)
  );

  displayRecipes(filteredRecipes);
});

// Display all recipes when the website loads
displayRecipes(recipes);
