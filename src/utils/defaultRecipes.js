export const DEFAULT_RECIPES = [
  {
    id: "spaghetti-carbonara",
    name: "Classic Spaghetti Carbonara",
    description: "An authentic Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper. Ready in 20 minutes.",
    servings: 4,
    ingredients: [
      { id: "ing-1", name: "Spaghetti", amount: 400, unit: "g", prepped: false },
      { id: "ing-2", name: "Guanciale or Pancetta (cubed)", amount: 150, unit: "g", prepped: false },
      { id: "ing-3", name: "Fresh Egg Yolks", amount: 4, unit: "large", prepped: false },
      { id: "ing-4", name: "Whole Egg", amount: 1, unit: "large", prepped: false },
      { id: "ing-5", name: "Pecorino Romano (grated)", amount: 75, unit: "g", prepped: false },
      { id: "ing-6", name: "Parmigiano Reggiano (grated)", amount: 25, unit: "g", prepped: false },
      { id: "ing-7", name: "Freshly Cracked Black Pepper", amount: 2, unit: "tsp", prepped: false },
      { id: "ing-8", name: "Salt", amount: 1, unit: "tbsp", prepped: false }
    ],
    steps: [
      {
        id: "step-1",
        stage: "Prep",
        text: "Grate the Pecorino Romano and Parmigiano Reggiano cheese into a bowl.",
        priority: "medium",
        duration: 0,
        completed: false
      },
      {
        id: "step-2",
        stage: "Prep",
        text: "Whisk the 4 egg yolks and 1 whole egg together in a bowl, then stir in the grated cheeses. Season generously with freshly cracked black pepper.",
        priority: "high",
        duration: 0,
        completed: false
      },
      {
        id: "step-3",
        stage: "Prep",
        text: "Cut the guanciale or pancetta into small lardons (cubes).",
        priority: "medium",
        duration: 0,
        completed: false
      },
      {
        id: "step-4",
        stage: "Cooking",
        text: "Bring a large pot of salted water (using the 1 tbsp salt) to a rolling boil.",
        priority: "medium",
        duration: 600, // 10 minutes
        completed: false
      },
      {
        id: "step-5",
        stage: "Cooking",
        text: "Add spaghetti to the boiling water and cook for 8-10 minutes until slightly under al dente.",
        priority: "high",
        duration: 540, // 9 minutes
        completed: false
      },
      {
        id: "step-6",
        stage: "Cooking",
        text: "While pasta cooks, heat a large skillet over medium heat. Add guanciale and fry until golden-brown and crispy, letting the fat render out.",
        priority: "medium",
        duration: 480, // 8 minutes
        completed: false
      },
      {
        id: "step-7",
        stage: "Cooking",
        text: "Turn off the heat under the skillet. Ladle 1/2 cup of boiling pasta water out of the pot and set aside, then drain the spaghetti.",
        priority: "medium",
        duration: 0,
        completed: false
      },
      {
        id: "step-8",
        stage: "Cooking",
        text: "Add the hot drained spaghetti directly to the skillet with guanciale and toss to coat in the rendered fat. Allow it to cool slightly (about 1 minute) so the eggs won't scramble.",
        priority: "high",
        duration: 60, // 1 minute
        completed: false
      },
      {
        id: "step-9",
        stage: "Plating",
        text: "Pour the egg and cheese mixture over the pasta. Toss rapidly to emulsify the eggs, cheese, and pork fat into a glossy sauce. Splash in reserved pasta water as needed to loosen.",
        priority: "high",
        duration: 0,
        completed: false
      },
      {
        id: "step-10",
        stage: "Plating",
        text: "Plate immediately. Garnish with extra grated Pecorino Romano and a final grind of black pepper. Serve piping hot!",
        priority: "low",
        duration: 0,
        completed: false
      }
    ]
  },
  {
    id: "chocolate-chip-cookies",
    name: "Classic Chocolate Chip Cookies",
    description: "Soft in the center, crispy on the edges, packed with brown butter and dark chocolate chunks. Yields about 16 cookies.",
    servings: 16,
    ingredients: [
      { id: "ing-101", name: "Unsalted Butter", amount: 115, unit: "g", prepped: false },
      { id: "ing-102", name: "Granulated Sugar", amount: 100, unit: "g", prepped: false },
      { id: "ing-103", name: "Light Brown Sugar (packed)", amount: 110, unit: "g", prepped: false },
      { id: "ing-104", name: "All-Purpose Flour", amount: 180, unit: "g", prepped: false },
      { id: "ing-105", name: "Baking Soda", amount: 0.5, unit: "tsp", prepped: false },
      { id: "ing-106", name: "Fine Sea Salt", amount: 0.75, unit: "tsp", prepped: false },
      { id: "ing-107", name: "Large Egg (room temperature)", amount: 1, unit: "unit", prepped: false },
      { id: "ing-108", name: "Vanilla Extract", amount: 1.5, unit: "tsp", prepped: false },
      { id: "ing-109", name: "Semi-Sweet Chocolate Chips/Chunks", amount: 175, unit: "g", prepped: false }
    ],
    steps: [
      {
        id: "step-101",
        stage: "Prep",
        text: "Melt the butter in a saucepan over medium heat, swirling occasionally, until it turns amber and develops a nutty aroma (brown butter). Pour into a bowl and let cool.",
        priority: "medium",
        duration: 300, // 5 minutes
        completed: false
      },
      {
        id: "step-102",
        stage: "Prep",
        text: "In a medium bowl, whisk together the flour, baking soda, and salt.",
        priority: "low",
        duration: 0,
        completed: false
      },
      {
        id: "step-103",
        stage: "Prep",
        text: "Add the white and brown sugars to the cooled brown butter. Whisk until fully combined with no lumps.",
        priority: "medium",
        duration: 0,
        completed: false
      },
      {
        id: "step-104",
        stage: "Prep",
        text: "Whisk in the egg and vanilla extract until the mixture becomes smooth, pale, and slightly thickened.",
        priority: "high",
        duration: 60, // 1 minute
        completed: false
      },
      {
        id: "step-105",
        stage: "Prep",
        text: "Fold in the dry ingredients using a spatula just until combined (do not overmix), then fold in the chocolate chips.",
        priority: "high",
        duration: 0,
        completed: false
      },
      {
        id: "step-106",
        stage: "Cooking",
        text: "Chill the cookie dough in the refrigerator for at least 30 minutes. This prevents the cookies from spreading too flat.",
        priority: "medium",
        duration: 1800, // 30 minutes
        completed: false
      },
      {
        id: "step-107",
        stage: "Cooking",
        text: "Preheat your oven to 375°F (190°C) and line two baking sheets with parchment paper.",
        priority: "low",
        duration: 600, // 10 minutes
        completed: false
      },
      {
        id: "step-108",
        stage: "Cooking",
        text: "Scoop the dough into 2-tablespoon sized balls and place them on the baking sheets, leaving 2 inches of space between cookies.",
        priority: "medium",
        duration: 0,
        completed: false
      },
      {
        id: "step-109",
        stage: "Cooking",
        text: "Bake for 9-11 minutes, or until the edges are golden brown but the centers are still soft.",
        priority: "high",
        duration: 600, // 10 minutes
        completed: false
      },
      {
        id: "step-110",
        stage: "Plating",
        text: "Remove from the oven, sprinkle with flaky sea salt if desired, and let cool on the baking sheet for 5 minutes before transferring to a wire rack.",
        priority: "medium",
        duration: 300, // 5 minutes
        completed: false
      }
    ]
  }
];
