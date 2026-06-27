export const MOCK_MEAL_PLANS = {
  balanced: {
    mealPlan: {
      breakfast: {
        name: "Quick Spinach & Feta Scramble",
        description: "Fluffy scrambled eggs cooked with fresh spinach and topped with crumbled feta cheese. Served with a slice of whole wheat toast.",
        cost: 3.50,
        steps: [
          "Whisk 2 eggs in a bowl with a pinch of salt and pepper.",
          "Sauté spinach in a pan with 1 tsp butter until wilted (about 2 minutes).",
          "Pour in eggs and scramble gently until just cooked through.",
          "Toast bread and plate eggs, topping with 20g feta cheese."
        ]
      },
      lunch: {
        name: "Avocado & Tomato Chickpea Salad",
        description: "A fresh, protein-packed salad combining canned chickpeas, ripe tomatoes, diced avocado, and a light lemon-olive oil dressing.",
        cost: 4.80,
        steps: [
          "Drain and rinse 150g canned chickpeas.",
          "Dice half an avocado and chop 1 medium tomato.",
          "Toss chickpeas, avocado, and tomato in a bowl.",
          "Drizzle with 1 tsp olive oil, squeeze lemon juice, and stir."
        ]
      },
      dinner: {
        name: "Lemon Herb Seared Chicken with Zucchini Noodles",
        description: "Tender chicken breast pan-seared in lemon juice, garlic, and thyme, paired with sautéed spiralized zucchini noodles.",
        cost: 6.20,
        steps: [
          "Pat chicken breast dry and season with salt, pepper, and dried thyme.",
          "Heat 1 tsp olive oil in a skillet and sear chicken for 6-7 minutes per side until cooked through.",
          "Remove chicken and let it rest; toss spiralized zucchini in the same hot pan for 2 minutes to warm through.",
          "Slice chicken and serve over the zucchini noodles, squeezed with fresh lemon."
        ]
      }
    },
    groceryList: [
      { id: "g-1", name: "Eggs", amount: "2 units", cost: 0.60, checked: false },
      { id: "g-2", name: "Fresh Spinach", amount: "50g", cost: 1.00, checked: false },
      { id: "g-3", name: "Feta Cheese", amount: "20g", cost: 0.80, checked: false },
      { id: "g-4", name: "Whole Wheat Bread", amount: "1 slice", cost: 0.20, checked: false },
      { id: "g-5", name: "Canned Chickpeas", amount: "1 can (400g)", cost: 0.90, checked: false },
      { id: "g-6", name: "Avocado", amount: "1 unit", cost: 1.50, checked: false },
      { id: "g-7", name: "Tomatoes", amount: "2 units", cost: 0.80, checked: false },
      { id: "g-8", name: "Chicken Breast", amount: "150g", cost: 2.50, checked: false },
      { id: "g-9", name: "Zucchini", amount: "2 medium", cost: 1.20, checked: false },
      { id: "g-10", name: "Lemons", amount: "1 unit", cost: 0.50, checked: false }
    ],
    substitutions: [
      {
        id: "sub-1",
        original: "Chicken Breast",
        substitute: "Firm Tofu",
        costDifference: -1.20,
        reason: "Tofu is a cheaper plant-based protein alternative."
      },
      {
        id: "sub-2",
        original: "Feta Cheese",
        substitute: "Cottage Cheese",
        costDifference: -0.40,
        reason: "Cottage cheese provides high protein at a lower bulk cost."
      },
      {
        id: "sub-3",
        original: "Avocado",
        substitute: "Canned Corn",
        costDifference: -0.80,
        reason: "Reduces cost while adding sweetness and texture to the salad."
      }
    ],
    budgetTips: [
      "Buy dried chickpeas in bulk instead of canned chickpeas to save up to 50% per serving.",
      "Substitute zucchini noodles with standard spaghetti pasta if you need a cheaper, higher-calorie carb source.",
      "Frozen spinach can be used instead of fresh spinach for the morning scramble, saving about $0.50."
    ]
  },
  vegetarian: {
    mealPlan: {
      breakfast: {
        name: "Creamy Maple Oatmeal with Apples",
        description: "Warm, satisfying oats cooked with almond milk, sweet red apple chunks, cinnamon, and a drizzle of maple syrup.",
        cost: 2.10,
        steps: [
          "Core and dice half a red apple.",
          "Add 40g oats and 200ml almond milk to a pot, cook over medium heat for 5 minutes.",
          "Stir in the diced apples, a pinch of cinnamon, and simmer for 2 minutes.",
          "Pour into a bowl and drizzle with 1 tsp maple syrup."
        ]
      },
      lunch: {
        name: "Caprese Toast with Balsamic Glaze",
        description: "Toasted bread topped with thick slices of mozzarella cheese, fresh tomatoes, basil leaves, and balsamic dressing.",
        cost: 3.90,
        steps: [
          "Toast 2 slices of sourdough or rustic bread.",
          "Slice 50g fresh mozzarella and 1 tomato.",
          "Arrange mozzarella and tomato slices over the warm toast.",
          "Top with basil leaves and a light drizzle of balsamic vinegar."
        ]
      },
      dinner: {
        name: "Easy Garlic Butter Lentil Pasta",
        description: "High-protein red lentil pasta tossed in a simple sauce of browned butter, minced garlic, spinach, and grated parmesan.",
        cost: 4.50,
        steps: [
          "Boil lentil pasta in salted water for 7-9 minutes until tender, then drain.",
          "In a pan, melt 1 tbsp butter, add 2 cloves minced garlic, and cook for 1 minute.",
          "Toss pasta, a handful of spinach, and half of the butter sauce together.",
          "Serve topped with 15g grated parmesan cheese."
        ]
      }
    },
    groceryList: [
      { id: "v-1", name: "Rolled Oats", amount: "100g", cost: 0.40, checked: false },
      { id: "v-2", name: "Almond Milk", amount: "500ml", cost: 1.00, checked: false },
      { id: "v-3", name: "Apples", amount: "1 unit", cost: 0.60, checked: false },
      { id: "v-4", name: "Maple Syrup", amount: "2 tbsp", cost: 0.80, checked: false },
      { id: "v-5", name: "Mozzarella Cheese", amount: "50g", cost: 1.50, checked: false },
      { id: "v-6", name: "Tomatoes", amount: "1 unit", cost: 0.40, checked: false },
      { id: "v-7", name: "Sourdough Bread", amount: "2 slices", cost: 0.60, checked: false },
      { id: "v-8", name: "Lentil Pasta", amount: "150g", cost: 1.80, checked: false },
      { id: "v-9", name: "Fresh Spinach", amount: "50g", cost: 1.00, checked: false },
      { id: "v-10", name: "Parmesan Cheese", amount: "15g", cost: 0.90, checked: false }
    ],
    substitutions: [
      {
        id: "sub-11",
        original: "Fresh Mozzarella",
        substitute: "Cheddar Cheese",
        costDifference: -0.60,
        reason: "Blocks of cheddar cheese are generally cheaper than fresh mozzarella."
      },
      {
        id: "sub-12",
        original: "Lentil Pasta",
        substitute: "Standard Wheat Pasta",
        costDifference: -1.10,
        reason: "Saves money, though it reduces the overall protein content of the meal."
      },
      {
        id: "sub-13",
        original: "Almond Milk",
        substitute: "Water or Tap Milk",
        costDifference: -0.50,
        reason: "Using tap milk or water to cook oats cuts milk costs."
      }
    ],
    budgetTips: [
      "Purchase a bulk bag of oats instead of individual instant packs to lower breakfast costs.",
      "Grow fresh basil on a windowsill; store-bought herbs are costly for single recipes.",
      "Replace lentil pasta with brown rice and brown lentils to achieve a high-protein complete amino profile at half the price."
    ]
  }
};

/**
 * Gets a mock plan closest to dietary selection.
 */
export function getMockMealPlan(diet = "none") {
  const normalized = diet.toLowerCase();
  if (normalized.includes("vegan") || normalized.includes("vegetarian") || normalized.includes("plant")) {
    return MOCK_MEAL_PLANS.vegetarian;
  }
  return MOCK_MEAL_PLANS.balanced;
}
