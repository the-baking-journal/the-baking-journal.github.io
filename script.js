const recipes = [
  {
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    description: "Brown butter chocolate chip cookies with a hint of cinnamon.",
    ingredients: [
      "168 g unsalted butter", "1 cup brown sugar", "¼ cup granulated sugar",
      "1 large egg and 1 egg yolk", "1 tbsp vanilla extract",
      "1¾ cups all-purpose flour", "¾ tsp baking soda", "¾ tsp salt",
      "1 tsp cinnamon", "1¼ cups chocolate chips", "Flaky sea salt, optional"
    ],
    instructions: [
      "Brown the butter in a saucepan over medium-low heat, stirring until golden and nutty. Allow it to cool slightly.",
      "Mix the brown butter with both sugars.",
      "Add the egg, egg yolk and vanilla. Mix until combined.",
      "Fold in the flour, baking soda, salt and cinnamon.",
      "Fold in the chocolate chips.",
      "Cover and chill the dough for at least 1 hour.",
      "Preheat the oven to 175°C and line baking trays with parchment paper.",
      "Scoop the dough into balls and place them on the trays.",
      "Bake for 12–13 minutes, until the edges are set.",
      "Sprinkle with flaky salt if desired. Allow to cool before serving."
    ],
    source: null,
    images: ["images/chocolate-chip-cookies.jpg"]
  },
  {
    name: "Cinnamon Rolls",
    category: "Pastries",
    description: "Soft homemade cinnamon rolls with cream cheese frosting.",
    ingredients: [
      "2 cups whole milk, warm", "½ cup granulated sugar",
      "113 g unsalted butter, melted", "2¼ tsp active dry yeast",
      "5 cups all-purpose flour, divided", "1 tsp baking powder",
      "2 tsp kosher salt", "¾ cup light brown sugar",
      "170 g unsalted butter, softened", "2 tbsp ground cinnamon",
      "113 g cream cheese, softened", "28 g unsalted butter, melted, for frosting",
      "4 tbsp milk", "1 tsp vanilla extract", "1 cup powdered sugar"
    ],
    instructions: [
      "Whisk the warm milk, sugar and melted butter together.",
      "Sprinkle in the yeast, stir and let sit for about 10 minutes until foamy.",
      "Add 4 cups of flour and stir. Cover and let rise for 1 hour, until nearly doubled.",
      "Butter two 9-inch round baking pans.",
      "Mix the brown sugar, softened butter and cinnamon for the filling.",
      "Add the remaining flour, baking powder and salt to the dough.",
      "Knead for at least 10 minutes until smooth and springy.",
      "Roll into a rectangle about 1 cm thick.",
      "Spread the filling evenly over the dough.",
      "Roll into a log from the short end and pinch the seam closed.",
      "Trim the ends and cut into even rolls, about 3.8 cm thick.",
      "Arrange the rolls in the pans. Cover and let rise for 35–45 minutes.",
      "Preheat the oven to 180°C.",
      "Bake for 25–30 minutes until golden brown.",
      "Whisk the cream cheese, melted butter, milk and vanilla together. Add powdered sugar and whisk until smooth.",
      "Cool the rolls for about 10 minutes, drizzle with frosting and serve."
    ],
    source: "https://tasty.co/article/hannahloewentheil/cinnamon-rolls-from-scratch-recipe-tips",
    images: ["images/cinnamon-rolls.jpg"]
  },
  {
    name: "Lemon Loaf",
    category: "Cakes",
    description: "A moist Starbucks-inspired lemon loaf with lemon glaze.",
    ingredients: [
      "1 cup granulated sugar", "Zest of 2 lemons", "113 g unsalted butter, melted",
      "2 eggs, room temperature", "1 tsp vanilla extract", "2 tbsp lemon juice",
      "¼ cup sour cream", "¼ cup milk", "1⅔ cups all-purpose flour",
      "½ tsp salt", "2 tsp baking powder", "For the glaze:",
      "1½ cups powdered sugar", "1 tbsp lemon juice", "1 tbsp milk or cream",
      "1 tbsp butter, melted", "Pinch of salt", "1 tsp vanilla extract"
    ],
    instructions: [
      "Preheat the oven to 175°C. Line or grease a loaf pan.",
      "Rub the lemon zest into the sugar using your fingers.",
      "Add the melted butter and mix.",
      "Add the vanilla and eggs, one at a time, mixing between additions.",
      "Mix in the sour cream, milk and lemon juice.",
      "Add the flour, baking powder and salt. Mix until smooth, without overmixing.",
      "Pour into the prepared loaf pan.",
      "Bake for 45–60 minutes, until a knife inserted in the centre comes out mostly clean.",
      "Whisk together all the glaze ingredients. Add a little extra milk if needed.",
      "Cool the loaf completely, then pour the glaze over it."
    ],
    source: "https://bromabakery.com/lemon-loaf-starbucks-copycat/",
    images: ["images/lemon-loaf.jpg"]
  },
  {
    name: "Perfect Cheesecake",
    category: "Cakes",
    description: "Creamy, rich cheesecake with a buttery graham cracker crust.",
    ingredients: [
      "For the crust:", "1½ cups graham cracker crumbs",
      "113 g unsalted butter, melted", "⅓ cup granulated sugar", "¼ tsp salt",
      "For the cheesecake:", "3 packages (8 oz each) cream cheese, room temperature",
      "8 oz sour cream, room temperature", "1¼ cups granulated sugar",
      "4 large eggs, room temperature", "1 tbsp vanilla extract", "½ tsp salt"
    ],
    instructions: [
      "Preheat the oven to 165°C.",
      "Place a large baking dish filled with about 5 cm of water on the bottom oven rack.",
      "Line a 9-inch springform pan with parchment paper and grease the sides.",
      "Mix the graham cracker crumbs, melted butter, sugar and salt.",
      "Press the mixture firmly into the bottom of the pan.",
      "Beat the cream cheese, sour cream and sugar on medium-low speed until smooth.",
      "Add the eggs one at a time, followed by vanilla and salt. Mix just until combined.",
      "Pour the filling over the crust.",
      "Bake for approximately 55 minutes, until the edges are set and the centre is slightly wobbly.",
      "Turn off the oven, open the door slightly and leave the cheesecake inside for 1 hour.",
      "Remove and cool on a rack for another hour.",
      "Run a knife around the edge, cover and refrigerate for at least 2 hours or overnight.",
      "Remove the springform rim and serve chilled."
    ],
    source: "https://bromabakery.com/perfect-cheesecake/",
    images: ["images/cheesecake-1.jpg", "images/cheesecake-2.jpg"]
  },
  {
    name: "Banana Bread Chocolate Chip Cookies",
    category: "Cookies",
    description: "Soft banana cookies with chocolate chips and cinnamon.",
    ingredients: [
      "1 small overripe banana, mashed (about ¼ cup)",
      "½ cup vegetable oil or melted butter (113 g if using butter)",
      "1 cup packed light brown sugar", "1 egg yolk", "1 tsp vanilla extract",
      "1⅓ cups all-purpose flour", "½ tsp baking soda", "2 tsp ground cinnamon",
      "½ tsp salt", "⅔ cup chocolate chips"
    ],
    instructions: [
      "Mash the banana until smooth.",
      "Mix the mashed banana, melted butter or oil and brown sugar.",
      "Add the egg yolk and vanilla. Mix well.",
      "Add the flour, salt, baking soda and cinnamon. Stir until just combined.",
      "Fold in the chocolate chips.",
      "Let the dough rest for about 15 minutes while the oven preheats.",
      "Preheat the oven to 175°C and line a baking tray with parchment paper.",
      "Scoop dough balls onto the tray, leaving space between them.",
      "Bake for 10–11 minutes, until the edges are set but the centres are still soft.",
      "Allow to cool before serving."
    ],
    source: "https://bromabakery.com/banana-bread-chocolate-chip-cookies/",
    images: ["images/banana-bread-cookies.jpg"]
  },
  {
    name: "Cookie Dough Banana Bread",
    category: "Breads",
    description: "Moist banana bread with chocolate chips and cookie dough pieces.",
    ingredients: [
      "For the cookie dough:", "4 tbsp melted coconut oil or butter (56 g butter)",
      "¼ cup coconut sugar or light brown sugar", "½ tsp vanilla extract", "1 egg",
      "¾ cup almond flour", "½ tsp baking soda", "½ cup dark chocolate chips",
      "For the banana bread:", "1¾ cups mashed ripe bananas", "2 eggs",
      "⅓ cup melted coconut oil or butter (75 g butter)", "1 tsp vanilla extract",
      "1½ cups gluten-free flour or all-purpose flour",
      "¾ cup coconut sugar or light brown sugar", "1 tsp baking soda",
      "½ tsp sea salt", "1 cup dark chocolate chips"
    ],
    instructions: [
      "Make the cookie dough: mix the melted coconut oil or butter with the coconut sugar.",
      "Add the vanilla and egg. Stir together.",
      "Mix in the almond flour and baking soda.",
      "Fold in the chocolate chips and refrigerate while making the banana bread.",
      "Preheat the oven to 175°C and line a loaf pan with parchment paper.",
      "Mix the mashed bananas, eggs, melted coconut oil or butter and vanilla.",
      "Add the flour, sugar, baking soda and salt. Stir until combined.",
      "Fold in the chocolate chips.",
      "Pour half the banana bread batter into the pan.",
      "Roll the chilled cookie dough into small balls and place about 10 over the batter.",
      "Cover with the remaining banana bread batter.",
      "Bake for 40–50 minutes, or until a toothpick comes out mostly clean.",
      "Cool completely before slicing."
    ],
    source: "https://organicallyaddison.com/cookie-dough-banana-bread/",
    images: ["images/cookie-dough-banana-bread.jpg"]
  },
  {
    name: "Snickerdoodle Cookies",
    category: "Cookies",
    description: "Soft cinnamon sugar cookies.",
    ingredients: [
      "227 g unsalted butter, room temperature", "1¼ cups granulated sugar",
      "¼ cup brown sugar", "2 eggs, room temperature", "½ tsp vanilla extract",
      "2¾ cups all-purpose flour", "2 tsp baking powder", "½ tsp salt",
      "1 tsp cinnamon", "For the coating:", "3 tbsp sugar", "2½ tsp cinnamon"
    ],
    instructions: [
      "Preheat the oven to 175°C and line baking trays with parchment paper.",
      "Cream the butter and both sugars until light and fluffy.",
      "Add the eggs and vanilla. Mix until combined.",
      "In a separate bowl, whisk together the flour, baking powder, salt and cinnamon.",
      "Gradually mix the dry ingredients into the butter mixture until a dough forms.",
      "Mix the coating sugar and cinnamon in a small bowl.",
      "Roll the dough into balls and coat each one in cinnamon sugar.",
      "Place on the prepared baking trays, leaving space between the cookies.",
      "Bake for approximately 8–10 minutes, until the edges are set and the centres remain soft.",
      "Allow to cool on the tray before serving."
    ],
    source: null,
    images: ["images/snickerdoodle-cookies.jpg"]
  },
  {
    name: "Cinnamon Roll Cookies",
    category: "Cookies",
    description: "Buttery sugar cookies with cinnamon filling and cream cheese drizzle.",
    ingredients: [
      "113 g unsalted butter, room temperature", "½ cup packed brown sugar",
      "1 tsp vanilla extract", "1 egg, room temperature", "1¼ cups all-purpose flour",
      "1 tsp baking powder", "¼ tsp salt", "½ tsp ground cinnamon",
      "For the filling:", "2 tbsp unsalted butter, melted", "¼ cup brown sugar",
      "2 tsp ground cinnamon", "For the optional frosting:", "1 tbsp cream cheese",
      "2 tbsp milk", "1 cup powdered sugar", "1 tsp vanilla extract", "Pinch of salt"
    ],
    instructions: [
      "Beat the softened butter and brown sugar until light and fluffy, about 3 minutes.",
      "Add the egg and vanilla. Mix until combined.",
      "Add the flour, baking powder, cinnamon and salt. Mix just until combined.",
      "Shape the dough into a flat rectangle, wrap and refrigerate for 1 hour.",
      "Roll the dough into a rectangle approximately 25 x 20 cm.",
      "Mix the melted butter, brown sugar and cinnamon for the filling.",
      "Spread the filling evenly over the dough.",
      "Roll the dough tightly into a log and seal the edge.",
      "Freeze the log for about 10 minutes to firm it up.",
      "Preheat the oven to 175°C and line a baking tray with parchment paper.",
      "Slice the log into cookies about 1.3 cm thick.",
      "Place the cookies about 5 cm apart on the tray.",
      "Bake for approximately 10 minutes, until the edges are golden and the centres are slightly soft.",
      "Cool on a wire rack.",
      "For the optional glaze, soften the cream cheese, then whisk with milk, powdered sugar, vanilla and salt.",
      "Drizzle over the cooled cookies."
    ],
    source: "https://bromabakery.com/cinnamon-roll-cookies/",
    images: ["images/cinnamon-roll-cookies.jpg"]
  },
  {
    name: "Biscoff Lotus Cookies",
    category: "Cookies",
    description: "Cookies filled with crushed Biscoff biscuits and white chocolate.",
    ingredients: [
      "115 g softened unsalted butter", "½ cup brown sugar", "¼ cup white sugar",
      "1 egg", "1 tsp vanilla extract", "2¼ cups all-purpose flour",
      "1 tsp baking powder", "½ tsp salt", "Approximately 1 cup crushed Biscoff biscuits",
      "⅔ cup white chocolate chips"
    ],
    instructions: [
      "Preheat the oven to 175°C.",
      "Cream together softened butter, brown sugar and white sugar.",
      "Add the egg and vanilla extract. Mix until combined.",
      "In a separate bowl, combine flour, baking powder and salt.",
      "Gradually add the dry ingredients to the wet ingredients.",
      "Fold in the crushed Biscoff biscuits and white chocolate chips.",
      "Scoop the dough into balls and place them on a baking tray lined with parchment paper.",
      "Bake until the edges are set and lightly golden.",
      "Allow the cookies to cool before serving."
    ],
    source: null,
    images: ["images/biscoff-lotus-cookies.jpg"]
  },
  {
    name: "Chewy Blondies",
    category: "Desserts",
    description: "Buttery, chewy chocolate chip blondies.",
    ingredients: [
      "113 g unsalted butter, melted", "1 cup packed light brown sugar",
      "1 large egg and 1 egg yolk, room temperature", "1 tbsp vanilla extract",
      "¼ tsp baking powder", "½ tsp salt", "1 cup all-purpose flour",
      "1 cup semisweet chocolate chips, optional"
    ],
    instructions: [
      "Preheat the oven to 175°C. Line an 8-inch square baking pan with parchment paper.",
      "Whisk together the melted butter and brown sugar.",
      "Add the egg, egg yolk and vanilla. Mix well.",
      "In another bowl, combine the baking powder, salt and flour.",
      "Fold the dry ingredients into the wet ingredients until just combined.",
      "Fold in the chocolate chips.",
      "Spread the batter evenly in the prepared pan.",
      "Bake for 25–30 minutes, until golden around the edges and set.",
      "Allow to cool completely before cutting into squares."
    ],
    source: "https://bromabakery.com/the-best-chewy-blondies/",
    images: ["images/chewy-blondies.jpg"]
  },
  {
    name: "Brown Butter Brownies",
    category: "Desserts",
    description: "Rich, fudgy brownies with nutty brown butter and a crackly top.",
    ingredients: [
      "170 g unsalted butter", "¾ cup Dutch-process cocoa powder",
      "1 tsp vanilla extract", "1¾ cups packed light brown sugar",
      "3 large eggs", "¾ cup all-purpose flour", "½ tsp salt",
      "½ cup semisweet or bittersweet chocolate chips, optional"
    ],
    instructions: [
      "Preheat the oven to 175°C. Line an 8-inch square baking pan with parchment paper.",
      "Brown the butter in a saucepan over medium heat, stirring until golden and nutty.",
      "Remove from the heat and whisk in the cocoa powder.",
      "Add the brown sugar and vanilla. Mix until combined.",
      "Add the eggs and mix until smooth.",
      "Fold in the flour and salt until just combined.",
      "Fold in chocolate chips if using.",
      "Spread the batter evenly in the prepared pan.",
      "Bake for approximately 30 minutes, until the edges are set and the centre is still slightly fudgy.",
      "Cool completely before slicing."
    ],
    source: "https://bromabakery.com/brown-butter-brownies/",
    images: ["images/brown-butter-brownies.jpg"]
  },
  {
    name: "Chocolate Banana Bread",
    category: "Breads",
    description: "Double chocolate banana bread with chocolate chips.",
    ingredients: [
      "3 large overripe bananas, mashed", "1 large egg", "1 tbsp vanilla extract",
      "¼ cup light brown sugar", "¼ cup granulated sugar", "1 tsp ground cinnamon",
      "1 cup all-purpose flour", "½ cup unsweetened cocoa powder",
      "1 tsp baking powder", "1 tsp baking soda", "½ tsp salt",
      "2 tbsp unsalted butter, melted (28 g)", "1 cup semisweet chocolate chips, divided"
    ],
    instructions: [
      "Preheat the oven to 175°C and grease a loaf pan.",
      "Mash the bananas in a large bowl.",
      "Add the egg, vanilla, brown sugar, granulated sugar and cinnamon. Mix together.",
      "In another bowl, combine the flour, cocoa powder, baking powder, baking soda and salt.",
      "Add the dry ingredients to the banana mixture and stir until combined.",
      "Gently mix in the melted butter and ¾ cup chocolate chips.",
      "Pour the batter into the prepared pan and sprinkle the remaining chocolate chips on top.",
      "Bake for 55–65 minutes, until a toothpick inserted into the centre comes out clean or with a few moist crumbs.",
      "Cool in the pan for 5–10 minutes, then transfer to a rack to cool."
    ],
    source: "https://tastesbetterfromscratch.com/chocolate-banana-bread/",
    images: ["images/chocolate-banana-bread.jpg"]
  },
  {
    name: "Biscoff Banana Bread",
    category: "Breads",
    description: "Moist banana bread with Biscoff spread and a sweet Biscoff glaze.",
    ingredients: [
      "3 ripe bananas, mashed", "½ cup avocado oil", "1 cup brown sugar",
      "2 eggs", "¼ cup Greek yogurt", "1 tsp vanilla bean paste",
      "½ cup melted Biscoff", "2 cups all-purpose flour", "1 tsp baking soda",
      "1 tsp cinnamon", "Pinch of salt", "For the glaze:", "½ cup powdered sugar",
      "2 tbsp Biscoff", "2 tbsp heavy cream"
    ],
    instructions: [
      "Preheat the oven to 175°C. Grease and line a loaf pan.",
      "Mash the bananas in a large bowl.",
      "Add the avocado oil, brown sugar, eggs, Greek yogurt, vanilla and melted Biscoff. Mix until combined.",
      "In a separate bowl, whisk together the flour, baking soda, cinnamon and salt.",
      "Fold the dry ingredients into the wet ingredients until just combined.",
      "Pour the batter into the prepared loaf pan.",
      "Bake for approximately 55–65 minutes, or until a toothpick inserted into the centre comes out with a few moist crumbs.",
      "Allow the loaf to cool before removing it from the pan.",
      "Mix the powdered sugar, Biscoff and heavy cream until smooth.",
      "Drizzle the glaze over the cooled banana bread."
    ],
    source: null,
    images: ["images/biscoff-banana-bread.jpg"]
  },
  {
    name: "Apple Pie",
    category: "Pies",
    description: "Classic apple pie with a buttery crust and cinnamon apple filling.",
    ingredients: [
      "For the crust:", "2½ cups all-purpose flour", "2 tbsp sugar", "1 tsp salt",
      "227 g cold unsalted butter", "3–4 tbsp ice water", "1 egg, for egg wash",
      "Coarse sugar, optional", "For the filling:", "6–7 apples, sliced",
      "½ cup brown sugar", "3 tbsp flour", "1 tbsp lemon juice", "2 tsp vanilla",
      "2½ tsp cinnamon", "½ tsp ground ginger", "¼ tsp nutmeg", "¼ tsp salt"
    ],
    instructions: [
      "Mix the flour, sugar and salt for the crust.",
      "Cut in the cold butter until the mixture resembles coarse crumbs.",
      "Add ice water gradually until the dough comes together.",
      "Divide the dough into two portions and chill.",
      "Mix the sliced apples with brown sugar, flour, lemon juice, vanilla and spices.",
      "Roll out the bottom crust and place it in a 9-inch pie dish.",
      "Add the apple filling.",
      "Roll out the top crust, place it over the filling and cut vents.",
      "Brush with beaten egg and sprinkle with coarse sugar if desired.",
      "Chill the assembled pie while the oven preheats to 190°C.",
      "Bake for approximately 1 hour, until the crust is golden and the filling is bubbling.",
      "Allow the pie to cool for about 1 hour before slicing."
    ],
    source: null,
    images: ["images/apple-pie.jpg"]
  }
];

// Add styling
const recipeStyles = document.createElement("style");
recipeStyles.textContent = `
.recipe-card {
  cursor: pointer;
  transition: transform .25s ease, box-shadow .25s ease;
  overflow: hidden;
}
.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(81,65,59,.10);
}
.recipe-card-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
  border-radius: 8px;
  margin-bottom: 12px;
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
  background: rgba(40,30,27,.55);
  display: none;
  justify-content: center;
  align-items: flex-start;
  padding: 20px;
  overflow-y: auto;
}
.recipe-overlay.active { display: flex; }
.recipe-window {
  background: #fffaf7;
  color: #51413b;
  width: 100%;
  max-width: 720px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 40px;
  margin: 20px auto;
  position: relative;
  border: 1px solid #eadbd5;
  border-radius: 12px;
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
.recipe-window li { margin-bottom: 12px; line-height: 1.6; }
.recipe-window .recipe-category {
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #b47d87;
}
.recipe-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}
.recipe-photo {
  width: 100%;
  max-height: 380px;
  object-fit: cover;
  border-radius: 10px;
  margin: 15px 0;
}
.recipe-source {
  margin-top: 35px;
  padding-top: 20px;
  border-top: 1px solid #eadbd5;
}
.recipe-source a { color: #b47d87; }
@media (max-width: 600px) {
  .recipe-window { padding: 28px 20px; }
  .recipe-window h2 { font-size: 29px; }
}
`;
document.head.appendChild(recipeStyles);

// Create recipe pop-up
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
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    const imageHTML = recipe.images && recipe.images.length
      ? `<img class="recipe-card-image" src="${escapeHTML(recipe.images[0])}" alt="${escapeHTML(recipe.name)}">`
      : "";

    card.innerHTML = `
      ${imageHTML}
      <p class="recipe-category">${escapeHTML(recipe.category)}</p>
      <h3>${escapeHTML(recipe.name)}</h3>
      <p class="recipe-description">${escapeHTML(recipe.description)}</p>
      <span class="recipe-link">Explore recipe →</span>
    `;

    card.addEventListener("click", () => openRecipe(recipe));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openRecipe(recipe);
      }
    });

    recipeList.appendChild(card);
  });
}

// Open recipe
function openRecipe(recipe) {
  const ingredientsHTML = recipe.ingredients.length
    ? `<h3>Ingredients</h3><ul>${recipe.ingredients.map(item =>
        `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
    : "";

  const instructionsHTML = recipe.instructions.length
    ? `<h3>Instructions</h3><ol>${recipe.instructions.map(item =>
        `<li>${escapeHTML(item)}</li>`).join("")}</ol>`
    : "";

  const imagesHTML = recipe.images && recipe.images.length
    ? `<div class="recipe-gallery">${recipe.images.map(src =>
        `<img class="recipe-photo" src="${escapeHTML(src)}" alt="${escapeHTML(recipe.name)}">`
      ).join("")}</div>`
    : "";

  const sourceHTML = recipe.source
    ? `<div class="recipe-source">
        <h3>Recipe Source</h3>
        <a href="${escapeHTML(recipe.source)}" target="_blank" rel="noopener noreferrer">
          View Original Recipe ↗
        </a>
      </div>`
    : `<div class="recipe-source">
        <h3>Recipe Source</h3>
        <p>Provided recipe.</p>
      </div>`;

  recipeDetails.innerHTML = `
    <p class="recipe-category">${escapeHTML(recipe.category)}</p>
    <h2>${escapeHTML(recipe.name)}</h2>
    <p>${escapeHTML(recipe.description)}</p>
    ${imagesHTML}
    ${ingredientsHTML}
    ${instructionsHTML}
    ${sourceHTML}
  `;

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Close pop-up
function closeRecipe() {
  overlay.classList.remove("active");
  document.body.style.overflow = "";
}

overlay.querySelector(".recipe-close").addEventListener("click", closeRecipe);

overlay.addEventListener("click", event => {
  if (event.target === overlay) closeRecipe();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeRecipe();
});

// Search recipes
searchInput.addEventListener("input", function () {
  const searchTerm = this.value.toLowerCase().trim();

  const filteredRecipes = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(searchTerm) ||
    recipe.category.toLowerCase().includes(searchTerm) ||
    recipe.description.toLowerCase().includes(searchTerm)
  );

  displayRecipes(filteredRecipes);
});

// Show all recipes
displayRecipes(recipes);
