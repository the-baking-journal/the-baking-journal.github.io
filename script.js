
const recipes = [
  {
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Classic homemade cookies with delicious chocolate chips."
  },
  {
    name: "Cinnamon Rolls",
    category: "Pastries",
    description: "Soft, fluffy cinnamon rolls with cream cheese frosting."
  },
  {
    name: "Lemon Loaf",
    category: "Cakes",
    description: "A delicious Starbucks-inspired lemon loaf."
  },
  {
    name: "Perfect Cheesecake",
    category: "Cakes",
    description: "Rich, creamy and smooth homemade cheesecake."
  },
  {
    name: "Snickerdoodle Cookies",
    category: "Cookies",
    description: "Soft cinnamon sugar cookies."
  },
  {
    name: "Biscoff Cookies",
    category: "Cookies",
    description: "Soft and chewy cookies filled with Lotus Biscoff."
  },
  {
    name: "Cinnamon Roll Cookies",
    category: "Cookies",
    description: "Delicious cookies inspired by cinnamon rolls."
  },
  {
    name: "Chewy Blondies",
    category: "Desserts",
    description: "Buttery, soft and chewy golden blondies."
  },
  {
    name: "Brown Butter Brownies",
    category: "Desserts",
    description: "Rich chocolate brownies with brown butter."
  },
  {
    name: "Biscoff Banana Bread",
    category: "Breads",
    description: "Moist banana bread with delicious Biscoff spread.",
    ingredients: [
      "3 ripe bananas, mashed",
      "1/2 cup avocado oil",
      "1 cup brown sugar",
      "2 eggs",
      "1/4 cup Greek yogurt",
      "1 tsp vanilla bean paste",
      "1/2 cup melted Biscoff",
      "2 cups all-purpose flour",
      "1 tsp baking soda",
      "1 tsp cinnamon",
      "A pinch of salt"
    ],
    extra: [
      "1/2 cup powdered sugar",
      "2 tbsp Biscoff",
      "2 tbsp heavy cream"
    ]
  },
  {
    name: "Chocolate Banana Bread",
    category: "Breads",
    description: "Homemade banana bread with chocolate."
  },
  {
    name: "Apple Pie",
    category: "Pies",
    description: "A classic homemade apple pie with a buttery crust and cinnamon apple filling."
  }
];

// Add the recipe window design
const recipeStyles = document.createElement("style");

recipeStyles.textContent = `
  .recipe-card {
    cursor: pointer;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .recipe-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(81,65,59,0.10);
  }

  .recipe-link {
    display: inline-block;
    margin-top: 12px;
    color: #b47d87;
    cursor: pointer;
  }

  .recipe-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(40,30,27,0.55);
    display: none;
    justify-content: center;
    align-items: center;
    padding: 20px;
    overflow-y: auto;
  }

  .recipe-overlay.active {
    display: flex;
  }

  .recipe-window {
    background: #fffaf7;
    color: #51413b;
    width: 100%;
    max-width: 720px;
    max-height: 90vh;
    overflow-y: auto;
    padding: 40px;
    position: relative;
    border: 1px solid #eadbd5;
  }

  .recipe-close {
    position: absolute;
    top: 15px;
    right: 20px;
    border: none;
    background: transparent;
    font-size: 30px;
    color: #b47d87;
    cursor: pointer;
  }

  .recipe-window h2 {
    font-family: Georgia, serif;
    font-size: 36px;
    margin: 15px 0;
  }

  .recipe-window h3 {
    font-family: Georgia, serif;
    margin-top: 30px;
    color: #b47d87;
  }

  .recipe-window li {
    margin-bottom: 12px;
    line-height: 1.6;
  }

  .recipe-window .recipe-category {
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #b47d87;
  }

  .recipe-note {
    background: #f6e9e7;
    padding: 18px;
    margin-top: 25px;
    line-height: 1.6;
  }

  @media (max-width: 600px) {
    .recipe-window {
      padding: 28px 20px;
    }

    .recipe-window h2 {
      font-size: 29px;
    }
  }
`;

document.head.appendChild(recipeStyles);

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

const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search");
const recipeDetails = document.getElementById("recipe-details");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// Display recipe cards
function displayRecipes(recipeArray) {
  recipeList.innerHTML = "";

  if (recipeArray.length === 0) {
    recipeList.innerHTML =
      "<p class='no-results'>No recipes found. Try another search ♡</p>";
    return;
  }

  recipeArray.forEach(recipe => {
    const card = document.createElement("article");
    card.className = "recipe-card";

    card.innerHTML = `
      <p class="recipe-category">${escapeHTML(recipe.category)}</p>
      <h3>${escapeHTML(recipe.name)}</h3>
      <p class="recipe-description">${escapeHTML(recipe.description)}</p>
      <span class="recipe-link">Explore recipe →</span>
    `;

    card.addEventListener("click", () => openRecipe(recipe));

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openRecipe(recipe);
      }
    });

    recipeList.appendChild(card);
  });
}

// Open an individual recipe
function openRecipe(recipe) {
  let content = `
    <p class="recipe-category">${escapeHTML(recipe.category)}</p>
    <h2>${escapeHTML(recipe.name)}</h2>
    <p>${escapeHTML(recipe.description)}</p>
  `;

  if (recipe.ingredients) {
    content += `
      <h3>Ingredients</h3>
      <ul>
        ${recipe.ingredients.map(item =>
          `<li>${escapeHTML(item)}</li>`
        ).join("")}
      </ul>
    `;
  }

  if (recipe.extra) {
    content += `
      <h3>For the Biscoff glaze</h3>
      <ul>
        ${recipe.extra.map(item =>
          `<li>${escapeHTML(item)}</li>`
        ).join("")}
      </ul>
    `;
  }

  if (!recipe.ingredients) {
    content += `
      <div class="recipe-note">
        The full ingredients and baking instructions for this
        recipe will be added soon. ♡
      </div>
    `;
  } else {
    content += `
      <div class="recipe-note">
        Ingredients are available above. Baking temperature,
        timing and preparation instructions will be added next.
      </div>
    `;
  }

  recipeDetails.innerHTML = content;
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close recipe window
function closeRecipe() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

overlay.querySelector(".recipe-close").addEventListener(
  "click",
  closeRecipe
);

overlay.addEventListener("click", event => {
  if (event.target === overlay) {
    closeRecipe();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeRecipe();
  }
});

// Search recipes
searchInput.addEventListener("input", function () {
  const searchTerm = this.value.toLowerCase();

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm) ||
    recipe.category.toLowerCase().includes(searchTerm)
  );

  displayRecipes(filteredRecipes);
});

// Show all recipes
displayRecipes(recipes);
