
const recipes = [
  {
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Classic homemade cookies with delicious chocolate chips."
  },
  {
    name: "Cinnamon Rolls",
    category: "Pastries",
    description: "Soft, fluffy cinnamon rolls with a sweet cream cheese frosting."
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
    description: "Soft cinnamon sugar cookies with a delicious flavour."
  },
  {
    name: "Biscoff Cookies",
    category: "Cookies",
    description: "Soft and chewy cookies filled with Lotus Biscoff."
  },
  {
    name: "Cinnamon Roll Cookies",
    category: "Cookies",
    description: "Delicious cookies inspired by classic cinnamon rolls."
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
    description: "Moist banana bread with delicious Biscoff spread."
  },
  {
    name: "Chocolate Banana Bread",
    category: "Breads",
    description: "Homemade banana bread with chocolate."
  },
  {
    name: "Apple Pie",
      category: "Pies",
description: "A classic homemade apple pie with a buttery crust and cinnamon apple filling.",
}
];

const recipeList = document.getElementById("recipe-list");
const searchInput = document.getElementById("search");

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
      <p class="recipe-category">${recipe.category}</p>
      <h3>${recipe.name}</h3>
      <p class="recipe-description">${recipe.description}</p>
      <span class="recipe-link">Explore recipe →</span>
    `;

    recipeList.appendChild(card);
  });
}

searchInput.addEventListener("input", function () {
  const searchTerm = this.value.toLowerCase();

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm) ||
    recipe.category.toLowerCase().includes(searchTerm)
  );

  displayRecipes(filteredRecipes);
});

displayRecipes(recipes);
