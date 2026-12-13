// Add Recipes

const recipes = [{
        title: 'Burger Sandwich',
        description: 'Juicy homemade burger with all the fixings',
        image: '../Images/burger.jfif',
        rating: 4.6,
        reviews: 421,
        difficulty: 'Easy',
        cuisine: 'American',
        prepTime: '15 min',
        cookTime: '20 min',
        servings: '4 people',
        ingredients: [
            '500g ground beef (80/20)',
            '4 burger buns',
            '4 slices cheddar cheese',
            'Lettuce leaves',
            'Tomato slices',
            'Red onion, sliced',
            'Pickles',
            'Burger sauce or condiments',
        ],
        instructions: [
            'Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.',
            'Season patties generously with salt and pepper on both sides.',
            'Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.',
            'Add cheese slices in the last minute of cooking and cover to melt.',
            'Toast burger buns lightly on the grill or in a pan.',
            'Assemble with sauce, lettuce, tomato, onion and pickles, then serve.',
        ],
        nutrition: {
            calories: '650 kcal',
            protein: '38g',
            carbs: '42g',
            fat: '35g',
            fiber: '2g',
            sodium: '920mg',
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            'Make indent in center to prevent burger from puffing up',
            'Let patties rest for 2-3 minutes before serving',
            'Toast buns for better texture and flavor',
        ],
    },
    {
        title: 'Caprese Sandwich',
        description: 'Fresh Italian sandwich with mozzarella, tomato, and basil',
        image: '../Images/main-photo.jfif',
        rating: 4.5,
        reviews: 189,
        difficulty: 'Easy',
        cuisine: 'Italian',
        prepTime: '10 min',
        cookTime: '10 min',
        servings: '2 people',
        ingredients: [
            '1 ciabatta bread',
            '200g fresh mozzarella, sliced',
            '2 large tomatoes, sliced',
            'Fresh basil leaves',
            '3 tablespoons pesto',
            '2 tablespoons balsamic glaze',
            'Olive oil',
            'Salt and pepper',
        ],
        instructions: [
            'Slice ciabatta bread in half horizontally.',
            'Toast bread lightly until just crispy.',
            'Spread pesto on both sides of bread.',
            'Layer mozzarella slices, tomato slices, and fresh basil leaves.',
            'Drizzle with olive oil and balsamic glaze. Season with salt and pepper.',
        ],
        nutrition: {
            calories: '480 kcal',
            protein: '22g',
            carbs: '48g',
            fat: '22g',
            fiber: '3g',
            sodium: '680mg',
        },
        tips: [
            'Use ripe, in-season tomatoes for best flavor',
            'Buffalo mozzarella is traditional but harder to slice',
            'Toast bread lightly - not too crispy',
            'Add prosciutto or salami for a heartier sandwich',
        ],
    },
    {
        title: 'Spaghetti Carbonara',
        description: 'Creamy Roman pasta with eggs, cheese, and crispy pancetta',
        image: '..//Images/spaghetti.jpg',
        rating: 4.8,
        reviews: 312,
        difficulty: 'Medium',
        cuisine: 'Italian',
        prepTime: '15 min',
        cookTime: '50 min',
        servings: '4 people',
        ingredients: [
            '400g spaghetti',
            '150g pancetta or guanciale, diced',
            '4 large eggs',
            '100g Pecorino Romano, finely grated',
            'Freshly ground black pepper',
            'Salt for the pasta water',
        ],
        instructions: [
            'Boil spaghetti in well-salted water until al dente. Keep 1 cup of the pasta water.',
            'Fry pancetta in a pan over medium heat until golden and crispy.',
            'Whisk eggs, grated cheese and plenty of black pepper in a bowl.',
            'Drain the pasta and toss it with the pancetta off the heat.',
            'Pour in the egg mixture, adding splashes of pasta water, and toss until creamy.',
        ],
        nutrition: {
            calories: '620 kcal',
            protein: '28g',
            carbs: '68g',
            fat: '26g',
            fiber: '3g',
            sodium: '780mg',
        },
        tips: [
            "Take the pan off the heat before adding eggs so they don't scramble",
            'Save pasta water - it makes the sauce silky',
            'Use freshly grated cheese for a smoother sauce',
            "Serve right away, carbonara doesn't wait",
        ],
    },
    {
        title: 'Chicken Fajitas',
        description: 'Sizzling chicken strips with peppers and onions in warm tortillas',
        image: '..//Images/chicken-fajitas.jfif',
        rating: 4.4,
        reviews: 267,
        difficulty: 'Easy',
        cuisine: 'Mexican',
        prepTime: '15 min',
        cookTime: '15 min',
        servings: '4 people',
        ingredients: [
            '600g chicken breast, sliced into strips',
            '2 bell peppers, sliced',
            '1 large onion, sliced',
            '2 tablespoons fajita seasoning',
            '2 tablespoons olive oil',
            '8 small flour tortillas',
            'Lime wedges',
            'Sour cream and salsa, to serve',
        ],
        instructions: [
            'Toss chicken strips with fajita seasoning and 1 tablespoon of oil.',
            'Heat a large skillet over high heat and cook the chicken for 6-7 minutes until browned. Set aside.',
            'In the same pan, cook peppers and onion for 4-5 minutes until softened.',
            'Return the chicken to the pan and squeeze lime juice over everything.',
            'Warm the tortillas and serve with sour cream and salsa.',
        ],
        nutrition: {
            calories: '540 kcal',
            protein: '42g',
            carbs: '46g',
            fat: '20g',
            fiber: '5g',
            sodium: '850mg',
        },
        tips: [
            'Cut chicken into even strips so it cooks at the same speed',
            'Use a very hot pan for that smoky char',
            'Warm tortillas wrapped in foil in the oven',
            "Don't overcrowd the pan, cook in batches",
        ],
    },
    {
        title: 'Greek Salad',
        description: 'Crisp, fresh salad with feta, olives, and a lemony dressing',
        image: '..//Images/greek-salad.jpg',
        rating: 4.3,
        reviews: 148,
        difficulty: 'Easy',
        cuisine: 'Greek',
        prepTime: '15 min',
        cookTime: '5 min',
        servings: '2 people',
        ingredients: [
            '3 ripe tomatoes, cut into wedges',
            '1 cucumber, sliced',
            '1 red onion, thinly sliced',
            '150g feta cheese',
            'Kalamata olives',
            '3 tablespoons olive oil',
            '1 tablespoon lemon juice',
            'Dried oregano, salt and pepper',
        ],
        instructions: [
            'Place tomatoes, cucumber, onion and olives in a large bowl.',
            'Whisk olive oil, lemon juice, oregano, salt and pepper together.',
            'Pour the dressing over the vegetables and toss gently.',
            'Top with feta and a pinch of oregano, then serve.',
        ],
        nutrition: {
            calories: '320 kcal',
            protein: '9g',
            carbs: '14g',
            fat: '26g',
            fiber: '4g',
            sodium: '720mg',
        },
        tips: [
            'Serve the feta in a whole slice on top for the classic look',
            'Salt the tomatoes a few minutes before mixing for more flavor',
            'Use a good extra virgin olive oil',
            'Add the dressing right before serving to keep it crisp',
        ],
    },
];

let lastIndex = -1;

function showRandomRecipe() {
    console.log('clicked', lastIndex);
    let index = Math.floor(Math.random() * recipes.length);
    while (index === lastIndex && recipes.length > 1) {
        index = Math.floor(Math.random() * recipes.length);
    }
    lastIndex = index;

    let recipe = recipes[index];

    let totalTime = parseInt(recipe.prepTime) + parseInt(recipe.cookTime);
    let alertBox = document.getElementById('long-time-alert');
    if (totalTime > 45) {
        alertBox.classList.remove('d-none');
    } else {
        alertBox.classList.add('d-none');
    }

    document.getElementById('recipe-image').src = recipe.image;
    document.getElementById('recipe-rating').textContent = recipe.rating;
    document.getElementById('recipe-reviews').textContent = '(' + recipe.reviews + ' reviews)';
    document.getElementById('recipe-prep').textContent = recipe.prepTime;
    document.getElementById('recipe-cook').textContent = recipe.cookTime;
    document.getElementById('recipe-servings').textContent = recipe.servings;
    document.getElementById('recipe-difficulty').textContent = recipe.difficulty;
    document.getElementById('recipe-cuisine').textContent = recipe.cuisine;
    document.getElementById('recipe-title').textContent = recipe.title;
    document.getElementById('recipe-description').textContent = recipe.description;

    let ingredientsList = document.getElementById('ingredients-list');
    ingredientsList.innerHTML = '';
    for (let i = 0; i < recipe.ingredients.length; i++) {
        ingredientsList.innerHTML +=
            '<li class="d-flex align-items-center gap-3 mb-3">' +
            '<span class="badge rounded-circle bg-orange text-white num">' +
            (i + 1) +
            '</span>' +
            recipe.ingredients[i] +
            '</li>';
    }

    let instructionsList = document.getElementById('instructions-list');
    instructionsList.innerHTML = '';
    for (let i = 0; i < recipe.instructions.length; i++) {
        instructionsList.innerHTML +=
            '<li class="d-flex align-items-center gap-3 mb-3 text-muted">' +
            '<span class="num-lg bg-orange num-bg text-white fw-bold fs-5">' +
            (i + 1) +
            '</span>' +
            recipe.instructions[i] +
            '</li>';
    }

    document.getElementById('nutrition-calories').textContent = recipe.nutrition.calories;
    document.getElementById('nutrition-protein').textContent = recipe.nutrition.protein;
    document.getElementById('nutrition-carbs').textContent = recipe.nutrition.carbs;
    document.getElementById('nutrition-fat').textContent = recipe.nutrition.fat;
    document.getElementById('nutrition-fiber').textContent = recipe.nutrition.fiber;
    document.getElementById('nutrition-sodium').textContent = recipe.nutrition.sodium;

    let tipsList = document.getElementById('tips-list');
    tipsList.innerHTML = '';
    for (let i = 0; i < recipe.tips.length; i++) {
        tipsList.innerHTML +=
            '<li class="bg-div-subtle border-start border-warning border-5 rounded-4 p-4 mb-3">' +
            '<i class="fa-solid fa-circle-check bg-mark me-2 fs-5"></i>' +
            recipe.tips[i] +
            '</li>';
    }
}

showRandomRecipe();

document.getElementById('try-another').addEventListener('click', showRandomRecipe);