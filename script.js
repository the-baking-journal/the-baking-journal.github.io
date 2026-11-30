
const recipes = [
  {
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Classic homemade chocolate chip cookies."
  },
  {
    name: "Cinnamon Rolls",
    category: "Pastries",
    description: "Soft, fluffy cinnamon rolls made from scratch."
  },
  {
    name: "Lemon Loaf",
    category: "Cakes",
    description: "A delicious Starbucks-inspired lemon loaf."
  },
  {
    name: "Perfect Cheesecake",
    category: "Cakes",
    description: "A creamy homemade cheesecake."
  },
  {
    name: "Banana Bread Chocolate Chip Cookies",
    category: "Cookies",
    description: "Banana bread meets chocolate chip cookies."
  },
  {
    name: "Cookie Dough Banana Bread",
    category: "Breads",
    description: "Banana bread with cookie dough flavours."
  },
  {
    name: "Snickerdoodle Cookies",
    category: "Cookies",
    description: "Soft cinnamon sugar cookies."
  },
  {
    name: "Cinnamon Roll Cookies",
    category: "Cookies",
    description: "Cookies inspired by cinnamon rolls."
  },
  {
    name: "Biscoff Cookies",
    category: "Cookies",
    description: "Delicious Biscoff-inspired cookies."
  },
  {
    name: "Chewy Blondies",
    category: "Bars",
    description: "Soft and chewy homemade blondies."
  },
  {
    name: "Brown Butter Brownies",
    category: "Brownies",
    description: "Rich chocolate brownies with brown butter."
  },
  {
    name: "Chocolate Banana Bread",
    category: "Breads",
    description: "Moist chocolate banana bread."
  },
  {
    name: "Lotus Banana Bread",
    category: "Breads",
    description: "Banana bread with Biscoff and a Biscoff glaze."
  },
  {
    name: "Apple Pie",
    category: "Pies",
    description: "Classic apple pie with cinnamon-spiced apples and buttery crust."
  },
  {
    name: "Pinterest Recipe",
    category: "Other",
    description: "A recipe saved from Pinterest."
  }
];

const recipeList = document.getElementById("recipe-list");
const search = document.getElementById("search");

function showRecipes(items) {
  recipeList.innerHTML = "";

  items.forEach(recipe => {
    const card = document.createElement("article");
    card.className = "recipe-card";

    const category = document.createElement("span");
    category.className = "category";
    category.textContent = recipe.category;

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const description = document.createElement("p");
    description.textContent = recipe.description;

    card.append(category, title, description);
    recipeList.appendChild(card);
  });
}

search.addEventListener("input", () => {
  const term = search.value.toLowerCase();

  const filtered = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(term) ||
    recipe.category.toLowerCase().includes(term)
  );

  showRecipes(filtered);
});

showRecipes(recipes);
