// Database of high-quality recipe templates categorized by diet and context
const recipeTemplates = {
  none: [
    {
      id: "egg_toast",
      name: "Avocado & Egg Sourdough Toast",
      type: "breakfast",
      description: "Crispy sourdough toast topped with creamy mashed avocado, perfectly poached eggs, and microgreens.",
      prepTime: 10,
      cookTime: 5,
      skillLevel: "Beginner",
      calories: 380,
      protein: 16,
      carbs: 24,
      fat: 22,
      tags: ["quick", "healthy", "high-protein"],
      instructions: [
        { text: "Toast the sourdough bread slices until golden brown.", wait: 0 },
        { text: "Mash the avocado with lemon juice, salt, and pepper.", wait: 0 },
        { text: "Poach the eggs in simmering water with a splash of vinegar for 3 minutes.", wait: 3 },
        { text: "Spread avocado on toast, place poached eggs on top, and season with chili flakes.", wait: 0 }
      ],
      groceryItems: [
        { name: "Sourdough Bread", quantity: 2, unit: "slices", unitPrice: 0.5, category: "Bakery" },
        { name: "Avocado", quantity: 1, unit: "pc", unitPrice: 1.5, category: "Produce" },
        { name: "Eggs", quantity: 2, unit: "pcs", unitPrice: 0.3, category: "Dairy/Eggs" },
        { name: "Lemon", quantity: 0.5, unit: "pc", unitPrice: 0.4, category: "Produce" },
        { name: "Microgreens & Chili Flakes", quantity: 1, unit: "g", unitPrice: 0.2, category: "Pantry" }
      ],
      substitutions: [
        { original: "Sourdough Bread", alternative: "Gluten-Free Bread", reason: "For gluten intolerance" },
        { original: "Eggs", alternative: "Sautéed Mushrooms", reason: "For egg-free option" }
      ]
    },
    {
      id: "caesar_wrap",
      name: "Grilled Chicken Caesar Wrap",
      type: "lunch",
      description: "Tender grilled chicken breast, crisp romaine lettuce, and shaved parmesan tossed in Caesar dressing, rolled in a flour tortilla.",
      prepTime: 10,
      cookTime: 10,
      skillLevel: "Beginner",
      calories: 520,
      protein: 34,
      carbs: 32,
      fat: 26,
      tags: ["quick", "lunch-box", "high-protein"],
      instructions: [
        { text: "Season chicken breast with garlic powder, salt, and pepper.", wait: 0 },
        { text: "Grill chicken breast in a hot pan for 5 minutes per side until cooked through.", wait: 10 },
        { text: "Slice chicken into thin strips.", wait: 0 },
        { text: "Toss chicken, chopped romaine, parmesan, and Caesar dressing together in a bowl.", wait: 0 },
        { text: "Warm the tortilla, fill with the chicken salad mixture, roll tightly, and slice in half.", wait: 0 }
      ],
      groceryItems: [
        { name: "Chicken Breast", quantity: 150, unit: "g", unitPrice: 2.5, category: "Meat/Poultry" },
        { name: "Romaine Lettuce", quantity: 1, unit: "head", unitPrice: 1.2, category: "Produce" },
        { name: "Parmesan Cheese", quantity: 30, unit: "g", unitPrice: 0.8, category: "Dairy/Eggs" },
        { name: "Caesar Dressing", quantity: 2, unit: "tbsp", unitPrice: 0.4, category: "Pantry" },
        { name: "Flour Tortilla", quantity: 1, unit: "pc", unitPrice: 0.5, category: "Bakery" }
      ],
      substitutions: [
        { original: "Chicken Breast", alternative: "Grilled Tofu strips", reason: "To make it vegetarian/vegan" },
        { original: "Flour Tortilla", alternative: "Large Lettuce Leaves", reason: "For a low-carb/GF alternative" }
      ]
    },
    {
      id: "salmon_asparagus",
      name: "Tuscan Pan-Seared Salmon & Asparagus",
      type: "dinner",
      description: "Crispy pan-seared salmon fillet finished with garlic herb butter, served with tender grilled asparagus spears.",
      prepTime: 12,
      cookTime: 12,
      skillLevel: "Intermediate",
      calories: 610,
      protein: 42,
      carbs: 8,
      fat: 45,
      tags: ["gourmet", "healthy", "cozy"],
      instructions: [
        { text: "Pat salmon dry with a paper towel and season skin side with salt and pepper.", wait: 0 },
        { text: "Heat olive oil in a skillet. Sear salmon skin-side down for 5-6 minutes until crispy.", wait: 6 },
        { text: "Flip and cook the other side for 3-4 minutes, adding garlic and butter to the pan to baste.", wait: 4 },
        { text: "Remove salmon. Toss asparagus in the remaining garlic butter in the same pan and sear for 4 minutes.", wait: 4 },
        { text: "Serve salmon alongside asparagus, squeezed with fresh lemon juice.", wait: 0 }
      ],
      groceryItems: [
        { name: "Salmon Fillet", quantity: 200, unit: "g", unitPrice: 6.0, category: "Seafood" },
        { name: "Asparagus", quantity: 100, unit: "g", unitPrice: 2.0, category: "Produce" },
        { name: "Butter", quantity: 20, unit: "g", unitPrice: 0.4, category: "Dairy/Eggs" },
        { name: "Garlic", quantity: 2, unit: "cloves", unitPrice: 0.2, category: "Produce" },
        { name: "Lemon", quantity: 0.5, unit: "pc", unitPrice: 0.4, category: "Produce" }
      ],
      substitutions: [
        { original: "Salmon Fillet", alternative: "Firm Tofu Block", reason: "For plant-based alternative" },
        { original: "Asparagus", alternative: "Green Beans", reason: "Budget-friendly option" },
        { original: "Butter", alternative: "Olive Oil", reason: "Dairy-free/vegan alternative" }
      ]
    }
  ],
  vegan: [
    {
      id: "tofu_scramble",
      name: "Spiced Tofu Scramble",
      type: "breakfast",
      description: "Scrambled organic tofu cooked with turmeric, nutritional yeast, baby spinach, and cherry tomatoes.",
      prepTime: 8,
      cookTime: 8,
      skillLevel: "Beginner",
      calories: 290,
      protein: 20,
      carbs: 12,
      fat: 16,
      tags: ["quick", "vegan", "high-protein"],
      instructions: [
        { text: "Crumble tofu into a bowl using your fingers.", wait: 0 },
        { text: "Heat olive oil in a skillet. Sauté minced garlic and halved cherry tomatoes for 2 minutes.", wait: 2 },
        { text: "Add crumbled tofu, turmeric, nutritional yeast, salt, and pepper. Sauté for 5 minutes.", wait: 5 },
        { text: "Stir in spinach until wilted, then serve immediately.", wait: 0 }
      ],
      groceryItems: [
        { name: "Firm Tofu", quantity: 200, unit: "g", unitPrice: 1.2, category: "Pantry" },
        { name: "Cherry Tomatoes", quantity: 80, unit: "g", unitPrice: 1.0, category: "Produce" },
        { name: "Baby Spinach", quantity: 50, unit: "g", unitPrice: 0.9, category: "Produce" },
        { name: "Nutritional Yeast", quantity: 10, unit: "g", unitPrice: 0.5, category: "Pantry" },
        { name: "Turmeric & Garlic", quantity: 1, unit: "g", unitPrice: 0.2, category: "Pantry" }
      ],
      substitutions: [
        { original: "Firm Tofu", alternative: "Chickpea Flour (for scramble batter)", reason: "Soy-free option" },
        { original: "Nutritional Yeast", alternative: "Vegan Cheddar shreds", reason: "For extra melt/creaminess" }
      ]
    },
    {
      id: "chickpea_salad",
      name: "Smashed Chickpea & Avocado Salad",
      type: "lunch",
      description: "A nutrient-dense sandwich spread of mashed chickpeas, ripe avocado, diced red onions, and lemon juice.",
      prepTime: 10,
      cookTime: 0,
      skillLevel: "Beginner",
      calories: 410,
      protein: 12,
      carbs: 48,
      fat: 18,
      tags: ["quick", "no-cook", "healthy"],
      instructions: [
        { text: "Rinse and drain canned chickpeas, then mash them coarsely in a bowl.", wait: 0 },
        { text: "Add avocado and mash together until combined but still chunky.", wait: 0 },
        { text: "Stir in chopped red onion, lemon juice, salt, and pepper.", wait: 0 },
        { text: "Spread over whole grain bread, top with cucumber slices, and enjoy.", wait: 0 }
      ],
      groceryItems: [
        { name: "Canned Chickpeas", quantity: 1, unit: "can", unitPrice: 0.9, category: "Pantry" },
        { name: "Avocado", quantity: 1, unit: "pc", unitPrice: 1.5, category: "Produce" },
        { name: "Red Onion", quantity: 0.25, unit: "pc", unitPrice: 0.2, category: "Produce" },
        { name: "Lemon", quantity: 0.5, unit: "pc", unitPrice: 0.4, category: "Produce" },
        { name: "Whole Grain Bread", quantity: 2, unit: "slices", unitPrice: 0.6, category: "Bakery" }
      ],
      substitutions: [
        { original: "Canned Chickpeas", alternative: "Canned Butter Beans", reason: "For a creamier texture" },
        { original: "Whole Grain Bread", alternative: "Lettuce Wraps", reason: "Low-carb / gluten-free" }
      ]
    },
    {
      id: "coconut_curry",
      name: "Creamy Chickpea & Spinach Coconut Curry",
      type: "dinner",
      description: "Rich, aromatic golden curry simmered with coconut milk, chickpeas, sweet potatoes, and tender spinach.",
      prepTime: 15,
      cookTime: 20,
      skillLevel: "Beginner",
      calories: 550,
      protein: 15,
      carbs: 65,
      fat: 22,
      tags: ["cozy", "meal-prep", "vegan"],
      instructions: [
        { text: "Dice sweet potatoes and cook in a pot with boiling water until slightly fork-tender.", wait: 8 },
        { text: "In a deep pan, sauté onions, garlic, and ginger until fragrant.", wait: 3 },
        { text: "Stir in curry paste or powder, then add coconut milk and drained chickpeas.", wait: 2 },
        { text: "Add sweet potato cubes, bring to a simmer, and let cook for 10 minutes until sauce thickens.", wait: 10 },
        { text: "Stir in baby spinach until wilted. Serve hot with steamed jasmine rice.", wait: 0 }
      ],
      groceryItems: [
        { name: "Canned Coconut Milk", quantity: 1, unit: "can", unitPrice: 1.5, category: "Pantry" },
        { name: "Canned Chickpeas", quantity: 1, unit: "can", unitPrice: 0.9, category: "Pantry" },
        { name: "Sweet Potato", quantity: 150, unit: "g", unitPrice: 0.8, category: "Produce" },
        { name: "Curry Paste & Spices", quantity: 1, unit: "pack", unitPrice: 0.7, category: "Pantry" },
        { name: "Spinach", quantity: 50, unit: "g", unitPrice: 0.9, category: "Produce" },
        { name: "Jasmine Rice", quantity: 100, unit: "g", unitPrice: 0.5, category: "Pantry" }
      ],
      substitutions: [
        { original: "Canned Coconut Milk", alternative: "Cashew Cream", reason: "Nut-based thickener" },
        { original: "Jasmine Rice", alternative: "Cauliflower Rice", reason: "Keto/low-calorie version" },
        { original: "Sweet Potato", alternative: "Carrots or Squash", reason: "Lower glycemic alternative" }
      ]
    }
  ],
  vegetarian: [
    {
      id: "yogurt_parfait",
      name: "Honey & Berry Greek Yogurt Parfait",
      type: "breakfast",
      description: "Thick Greek yogurt layered with wild berries, raw organic honey, and toasted granola.",
      prepTime: 5,
      cookTime: 0,
      skillLevel: "Beginner",
      calories: 310,
      protein: 18,
      carbs: 38,
      fat: 8,
      tags: ["quick", "healthy", "high-protein"],
      instructions: [
        { text: "Spoon half of the Greek yogurt into a glass or bowl.", wait: 0 },
        { text: "Add a layer of mixed fresh berries and granola.", wait: 0 },
        { text: "Spoon remaining yogurt over the layer, top with remaining berries and granola.", wait: 0 },
        { text: "Drizzle with honey and serve cold.", wait: 0 }
      ],
      groceryItems: [
        { name: "Greek Yogurt", quantity: 200, unit: "g", unitPrice: 1.8, category: "Dairy/Eggs" },
        { name: "Mixed Berries", quantity: 80, unit: "g", unitPrice: 1.5, category: "Produce" },
        { name: "Granola", quantity: 40, unit: "g", unitPrice: 0.8, category: "Pantry" },
        { name: "Honey", quantity: 1, unit: "tbsp", unitPrice: 0.5, category: "Pantry" }
      ],
      substitutions: [
        { original: "Greek Yogurt", alternative: "Coconut Yogurt", reason: "Vegan/dairy-free option" },
        { original: "Honey", alternative: "Maple Syrup", reason: "Vegan sweetener alternative" }
      ]
    },
    {
      id: "caprese_sandwich",
      name: "Pesto Caprese Focaccia Sandwich",
      type: "lunch",
      description: "Crispy focaccia stuffed with creamy basil pesto, heirloom tomato slices, fresh mozzarella, and balsamic glaze.",
      prepTime: 8,
      cookTime: 4,
      skillLevel: "Beginner",
      calories: 490,
      protein: 18,
      carbs: 45,
      fat: 26,
      tags: ["quick", "comfort"],
      instructions: [
        { text: "Slice the focaccia bread in half.", wait: 0 },
        { text: "Spread basil pesto generously on the bottom slice.", wait: 0 },
        { text: "Layer fresh mozzarella slices and tomato slices over the pesto.", wait: 0 },
        { text: "Drizzle with balsamic glaze and top with fresh basil leaves.", wait: 0 },
        { text: "Toast in a pan or panini press for 3-4 minutes until cheese slightly melts.", wait: 4 }
      ],
      groceryItems: [
        { name: "Focaccia Bread", quantity: 1, unit: "slice", unitPrice: 1.2, category: "Bakery" },
        { name: "Basil Pesto", quantity: 2, unit: "tbsp", unitPrice: 0.8, category: "Pantry" },
        { name: "Fresh Mozzarella", quantity: 80, unit: "g", unitPrice: 1.8, category: "Dairy/Eggs" },
        { name: "Heirloom Tomato", quantity: 1, unit: "pc", unitPrice: 0.8, category: "Produce" },
        { name: "Balsamic Glaze & Basil", quantity: 1, unit: "g", unitPrice: 0.4, category: "Pantry" }
      ],
      substitutions: [
        { original: "Fresh Mozzarella", alternative: "Vegan Mozzarella shreds", reason: "To make it vegan" },
        { original: "Focaccia Bread", alternative: "Gluten-Free Panini Bread", reason: "Gluten-free version" }
      ]
    },
    {
      id: "mushroom_risotto",
      name: "Creamy Wild Mushroom Risotto",
      type: "dinner",
      description: "Rich, slow-stirred Arborio rice cooked with wild mushrooms, garlic, vegetable broth, and freshly grated parmesan.",
      prepTime: 15,
      cookTime: 30,
      skillLevel: "Chef",
      calories: 580,
      protein: 14,
      carbs: 72,
      fat: 22,
      tags: ["gourmet", "cozy"],
      instructions: [
        { text: "Heat vegetable broth in a separate pot to a gentle simmer.", wait: 0 },
        { text: "In a deep pan, sauté sliced wild mushrooms in butter and olive oil until browned, then set aside.", wait: 6 },
        { text: "In the same pan, sauté finely diced shallots and garlic. Add Arborio rice, stirring to toast for 2 minutes.", wait: 2 },
        { text: "Pour in vegetable broth one ladle at a time, stirring constantly. Wait for the rice to absorb broth before adding more.", wait: 18 },
        { text: "When rice is tender and creamy, stir back in the mushrooms, grated parmesan, and a knob of butter.", wait: 2 },
        { text: "Season with fresh thyme and pepper, cover and let sit for 2 minutes before serving.", wait: 2 }
      ],
      groceryItems: [
        { name: "Arborio Rice", quantity: 100, unit: "g", unitPrice: 1.0, category: "Pantry" },
        { name: "Wild Mushrooms", quantity: 150, unit: "g", unitPrice: 2.5, category: "Produce" },
        { name: "Parmesan Cheese", quantity: 40, unit: "g", unitPrice: 1.0, category: "Dairy/Eggs" },
        { name: "Shallot & Garlic", quantity: 1, unit: "g", unitPrice: 0.4, category: "Produce" },
        { name: "Vegetable Broth", quantity: 500, unit: "ml", unitPrice: 0.6, category: "Pantry" },
        { name: "Butter & Herbs", quantity: 1, unit: "g", unitPrice: 0.5, category: "Dairy/Eggs" }
      ],
      substitutions: [
        { original: "Arborio Rice", alternative: "Pearl Barley", reason: "For a nuttier, high-fiber substitute" },
        { original: "Parmesan Cheese", alternative: "Nutritional Yeast", reason: "Vegan cheese replacement" },
        { original: "Butter & Herbs", alternative: "Olive Oil & Vegan Butter", reason: "Vegan fat replacement" }
      ]
    }
  ],
  keto: [
    {
      id: "keto_eggs",
      name: "Bacon, Eggs & Avocado Keto Plate",
      type: "breakfast",
      description: "Crispy smoked bacon strips, fried eggs, and a sliced avocado sprinkled with sesame seasoning.",
      prepTime: 5,
      cookTime: 10,
      skillLevel: "Beginner",
      calories: 590,
      protein: 28,
      carbs: 6,
      fat: 52,
      tags: ["quick", "keto", "high-protein"],
      instructions: [
        { text: "Cook bacon in a cold skillet, heating gradually until crispy. Remove and drain on paper towels.", wait: 7 },
        { text: "Fry the eggs in the remaining hot bacon grease to your preferred doneness.", wait: 3 },
        { text: "Slice the avocado in half and scoop out slices.", wait: 0 },
        { text: "Assemble bacon, eggs, and avocado on a plate, then season with sesame seeds and sea salt.", wait: 0 }
      ],
      groceryItems: [
        { name: "Smoked Bacon", quantity: 4, unit: "strips", unitPrice: 1.8, category: "Meat/Poultry" },
        { name: "Eggs", quantity: 2, unit: "pcs", unitPrice: 0.3, category: "Dairy/Eggs" },
        { name: "Avocado", quantity: 1, unit: "pc", unitPrice: 1.5, category: "Produce" },
        { name: "Everything Bagel Seasoning", quantity: 1, unit: "tsp", unitPrice: 0.2, category: "Pantry" }
      ],
      substitutions: [
        { original: "Smoked Bacon", alternative: "Smoked Turkey Bacon or Salmon", reason: "Pork-free alternative" },
        { original: "Bacon Grease (for frying)", alternative: "Coconut Oil", reason: "Alternative fat option" }
      ]
    },
    {
      id: "keto_tuna_boats",
      name: "Keto Tuna Salad Lettuce Boats",
      type: "lunch",
      description: "Premium flaked tuna mixed with full-fat avocado oil mayo and diced celery, served in crisp Romaine lettuce cups.",
      prepTime: 8,
      cookTime: 0,
      skillLevel: "Beginner",
      calories: 420,
      protein: 26,
      carbs: 4,
      fat: 34,
      tags: ["quick", "no-cook", "keto"],
      instructions: [
        { text: "Drain canned tuna and flake into a mixing bowl.", wait: 0 },
        { text: "Add mayonnaise, finely chopped celery, salt, pepper, and a dash of mustard. Stir well.", wait: 0 },
        { text: "Separate large romaine lettuce leaves and rinse thoroughly, patting dry.", wait: 0 },
        { text: "Spoon the tuna salad evenly into the lettuce cups, top with micro-greens, and serve.", wait: 0 }
      ],
      groceryItems: [
        { name: "Canned Tuna", quantity: 1, unit: "can", unitPrice: 1.4, category: "Pantry" },
        { name: "Avocado Oil Mayo", quantity: 3, unit: "tbsp", unitPrice: 0.9, category: "Pantry" },
        { name: "Celery", quantity: 1, unit: "stalk", unitPrice: 0.3, category: "Produce" },
        { name: "Romaine Lettuce Leaves", quantity: 4, unit: "pcs", unitPrice: 0.6, category: "Produce" }
      ],
      substitutions: [
        { original: "Canned Tuna", alternative: "Canned Salmon or Shredded Chicken", reason: "Alternative proteins" },
        { original: "Avocado Oil Mayo", alternative: "Greek Yogurt (non-Keto)", reason: "Lower fat / high-protein option" }
      ]
    },
    {
      id: "garlic_steak",
      name: "Ribeye Steak with Cauliflower Puree",
      type: "dinner",
      description: "Pan-seared garlic-butter basted Ribeye steak served alongside a silky, buttery cauliflower mash.",
      prepTime: 15,
      cookTime: 15,
      skillLevel: "Intermediate",
      calories: 780,
      protein: 48,
      carbs: 8,
      fat: 62,
      tags: ["gourmet", "keto"],
      instructions: [
        { text: "Cut cauliflower into florets and steam until completely soft.", wait: 10 },
        { text: "Pat ribeye dry, and season aggressively with salt and coarse black pepper on all sides.", wait: 0 },
        { text: "Heat a heavy skillet until smoking hot. Sear steak for 3 minutes without moving.", wait: 3 },
        { text: "Flip, add butter, smashed garlic, and rosemary to the skillet. Baste steak for another 3 minutes.", wait: 3 },
        { text: "Remove steak to rest for 5 minutes. Meanwhile, blend cauliflower in a food processor with butter, heavy cream, salt, and garlic.", wait: 5 },
        { text: "Slice the rested steak and serve over the warm cauliflower puree.", wait: 0 }
      ],
      groceryItems: [
        { name: "Ribeye Steak", quantity: 250, unit: "g", unitPrice: 9.0, category: "Meat/Poultry" },
        { name: "Cauliflower", quantity: 250, unit: "g", unitPrice: 1.8, category: "Produce" },
        { name: "Butter", quantity: 40, unit: "g", unitPrice: 0.8, category: "Dairy/Eggs" },
        { name: "Heavy Cream", quantity: 30, unit: "ml", unitPrice: 0.4, category: "Dairy/Eggs" },
        { name: "Garlic & Rosemary", quantity: 1, unit: "g", unitPrice: 0.3, category: "Produce" }
      ],
      substitutions: [
        { original: "Ribeye Steak", alternative: "Thick Pork Chop", reason: "More budget-friendly meat option" },
        { original: "Cauliflower Mash", alternative: "Mashed Potatoes (non-Keto)", reason: "Traditional carb-rich side" },
        { original: "Heavy Cream", alternative: "Canned Coconut Cream", reason: "Dairy-free alternative" }
      ]
    }
  ],
  glutenfree: [
    {
      id: "gf_oat_parfait",
      name: "Gluten-Free Oats Berry Parfait",
      type: "breakfast",
      description: "Overnight gluten-free rolled oats cooked in almond milk, layered with strawberry puree and pumpkin seeds.",
      prepTime: 5,
      cookTime: 0,
      skillLevel: "Beginner",
      calories: 340,
      protein: 10,
      carbs: 46,
      fat: 12,
      tags: ["quick", "healthy", "gluten-free"],
      instructions: [
        { text: "Combine gluten-free rolled oats, almond milk, and chia seeds in a jar. Shake and refrigerate overnight (or let sit for 10 minutes).", wait: 10 },
        { text: "Mash strawberries in a bowl with a drizzle of maple syrup to create a puree.", wait: 0 },
        { text: "Layer the oats and strawberry puree in a glass.", wait: 0 },
        { text: "Top with pumpkin seeds and fresh berries.", wait: 0 }
      ],
      groceryItems: [
        { name: "Gluten-Free Rolled Oats", quantity: 50, unit: "g", unitPrice: 0.8, category: "Pantry" },
        { name: "Almond Milk", quantity: 150, unit: "ml", unitPrice: 0.4, category: "Dairy/Eggs" },
        { name: "Strawberries & Berries", quantity: 80, unit: "g", unitPrice: 1.5, category: "Produce" },
        { name: "Chia & Pumpkin Seeds", quantity: 15, unit: "g", unitPrice: 0.6, category: "Pantry" }
      ],
      substitutions: [
        { original: "Almond Milk", alternative: "Oat Milk (GF-certified) or Coconut Milk", reason: "Nut-free alternatives" },
        { original: "Maple Syrup", alternative: "Monk fruit drops", reason: "Sugar-free option" }
      ]
    },
    {
      id: "turkey_lettuce_wraps",
      name: "Asian Turkey Lettuce Wraps",
      type: "lunch",
      description: "Lean ground turkey sautéed with ginger, garlic, water chestnuts, and gluten-free tamari, wrapped in butter lettuce.",
      prepTime: 10,
      cookTime: 10,
      skillLevel: "Beginner",
      calories: 370,
      protein: 28,
      carbs: 14,
      fat: 18,
      tags: ["quick", "healthy", "gluten-free"],
      instructions: [
        { text: "Heat sesame oil in a skillet. Sauté minced ginger, garlic, and sliced green onions for 2 minutes.", wait: 2 },
        { text: "Add ground turkey and cook, breaking it up with a wooden spoon, until browned (about 6 minutes).", wait: 6 },
        { text: "Stir in gluten-free tamari (soy sauce substitute) and diced water chestnuts. Simmer for 2 minutes.", wait: 2 },
        { text: "Spoon the hot turkey mixture into washed butter lettuce leaves, garnish with sesame seeds.", wait: 0 }
      ],
      groceryItems: [
        { name: "Ground Turkey", quantity: 150, unit: "g", unitPrice: 2.2, category: "Meat/Poultry" },
        { name: "Butter Lettuce", quantity: 1, unit: "head", unitPrice: 1.5, category: "Produce" },
        { name: "GF Tamari Sauce", quantity: 2, unit: "tbsp", unitPrice: 0.5, category: "Pantry" },
        { name: "Ginger, Garlic & Green Onion", quantity: 1, unit: "g", unitPrice: 0.4, category: "Produce" },
        { name: "Sesame Oil", quantity: 1, unit: "tbsp", unitPrice: 0.3, category: "Pantry" }
      ],
      substitutions: [
        { original: "Ground Turkey", alternative: "Minced Mushrooms & Tofu", reason: "Vegan alternative" },
        { original: "GF Tamari Sauce", alternative: "Coconut Aminos", reason: "Soy-free and GF alternative" }
      ]
    },
    {
      id: "shrimp_zoodles",
      name: "Lemon Garlic Shrimp with Zucchini Noodles",
      type: "dinner",
      description: "Succulent shrimp sautéed in white wine, butter, and garlic, tossed with fresh spiralized zucchini noodles.",
      prepTime: 12,
      cookTime: 8,
      skillLevel: "Intermediate",
      calories: 460,
      protein: 36,
      carbs: 10,
      fat: 28,
      tags: ["gourmet", "quick", "gluten-free"],
      instructions: [
        { text: "Spiralize zucchini or pat dry store-bought zucchini noodles (zoodles) with a paper towel.", wait: 0 },
        { text: "Heat olive oil and butter in a large skillet. Add minced garlic and red pepper flakes, sautéing for 1 minute.", wait: 1 },
        { text: "Add peeled, deveined shrimp to the skillet and cook for 2 minutes until pink. Flip and cook 1 more minute.", wait: 3 },
        { text: "Pour in lemon juice and a splash of white wine (optional), let simmer for 2 minutes to reduce.", wait: 2 },
        { text: "Add the zucchini noodles, tossing them in the lemon garlic sauce for just 2 minutes until hot but still crisp.", wait: 2 },
        { text: "Garnish with freshly chopped parsley and grated parmesan cheese.", wait: 0 }
      ],
      groceryItems: [
        { name: "Large Shrimp", quantity: 180, unit: "g", unitPrice: 5.5, category: "Seafood" },
        { name: "Zucchini", quantity: 2, unit: "pcs", unitPrice: 1.0, category: "Produce" },
        { name: "Butter", quantity: 20, unit: "g", unitPrice: 0.4, category: "Dairy/Eggs" },
        { name: "Garlic", quantity: 3, unit: "cloves", unitPrice: 0.3, category: "Produce" },
        { name: "Lemon", quantity: 0.5, unit: "pc", unitPrice: 0.4, category: "Produce" },
        { name: "Parmesan Cheese", quantity: 20, unit: "g", unitPrice: 0.6, category: "Dairy/Eggs" }
      ],
      substitutions: [
        { original: "Large Shrimp", alternative: "Sautéed Chicken strips", reason: "Shellfish-free alternative" },
        { original: "Zucchini Noodles", alternative: "Gluten-Free Spaghetti", reason: "For a heartier carb meal" },
        { original: "Butter", alternative: "Ghee or Olive Oil", reason: "Dairy-free option" }
      ]
    }
  ]
};

// Main generator function
export function generateLocalPlan(inputs) {
  const {
    dayDescription = "",
    diet = "none",
    budget = 40,
    householdSize = 2,
    skillLevel = "Beginner",
    timeAvailable = "Moderate"
  } = inputs;

  const lowercaseDay = dayDescription.toLowerCase();
  const dietCategory = diet.toLowerCase();
  
  // 1. Select the recipes based on diet category
  const candidates = recipeTemplates[dietCategory] || recipeTemplates.none;
  
  // Separate into Breakfast, Lunch, Dinner
  let breakfast = candidates.find(r => r.type === "breakfast") || recipeTemplates.none.find(r => r.type === "breakfast");
  let lunch = candidates.find(r => r.type === "lunch") || recipeTemplates.none.find(r => r.type === "lunch");
  let dinner = candidates.find(r => r.type === "dinner") || recipeTemplates.none.find(r => r.type === "dinner");

  // Deep clone meals so we can modify them dynamically
  const meals = [JSON.parse(JSON.stringify(breakfast)), JSON.parse(JSON.stringify(lunch)), JSON.parse(JSON.stringify(dinner))];

  // 2. Adjust recipes based on "day description" context
  let planModifications = [];
  
  // Context Check: Workout / High-protein
  const isWorkout = lowercaseDay.includes("workout") || lowercaseDay.includes("gym") || lowercaseDay.includes("run") || lowercaseDay.includes("exercise") || lowercaseDay.includes("training");
  if (isWorkout) {
    planModifications.push("Added extra protein portion to support muscle recovery from your physical activity today.");
    meals.forEach(meal => {
      meal.protein = Math.round(meal.protein * 1.25);
      meal.calories = Math.round(meal.calories * 1.1);
      // Adjust key protein ingredients
      meal.groceryItems.forEach(item => {
        if (item.category === "Meat/Poultry" || item.category === "Seafood" || item.category === "Dairy/Eggs" || item.name.includes("Tofu")) {
          item.quantity = Math.round(item.quantity * 1.25 * 10) / 10;
        }
      });
    });
  }

  // Context Check: Busy / Fast
  const isBusy = lowercaseDay.includes("busy") || lowercaseDay.includes("work") || lowercaseDay.includes("meeting") || lowercaseDay.includes("rushed") || lowercaseDay.includes("fast") || timeAvailable === "Quick";
  if (isBusy) {
    planModifications.push("Optimized meal steps and prep styles for a quick, busy schedule.");
    meals.forEach(meal => {
      // Reduce times
      meal.prepTime = Math.max(3, Math.round(meal.prepTime * 0.7));
      meal.cookTime = Math.max(0, Math.round(meal.cookTime * 0.7));
    });
  }

  // Context Check: Cozy / Comfort
  const isCozy = lowercaseDay.includes("cozy") || lowercaseDay.includes("cold") || lowercaseDay.includes("relax") || lowercaseDay.includes("weekend") || lowercaseDay.includes("rain") || lowercaseDay.includes("friend");
  if (isCozy) {
    planModifications.push("Selected comforting ingredients for a warm, cozy meal experience.");
    meals.forEach(meal => {
      if (meal.type === "dinner") {
        meal.description += " perfect for a relaxing and cozy evening.";
      }
    });
  }

  // 3. Compile and scale the grocery list based on household size
  const groceryMap = {};
  const substitutionsList = [];

  meals.forEach(meal => {
    // Collect substitutions
    if (meal.substitutions) {
      meal.substitutions.forEach(sub => {
        // Avoid duplicate substitutions
        if (!substitutionsList.some(s => s.original === sub.original)) {
          substitutionsList.push(sub);
        }
      });
    }

    meal.groceryItems.forEach(item => {
      const scaleFactor = householdSize;
      const scaledQty = Math.round(item.quantity * scaleFactor * 10) / 10;
      // Slightly discount unit cost for buying larger sizes
      const discount = householdSize > 2 ? 0.9 : 1.0;
      const scaledPrice = Math.round((item.unitPrice * scaledQty * discount) * 100) / 100;

      if (groceryMap[item.name]) {
        groceryMap[item.name].quantity += scaledQty;
        groceryMap[item.name].totalPrice = Math.round((groceryMap[item.name].totalPrice + scaledPrice) * 100) / 100;
      } else {
        groceryMap[item.name] = {
          name: item.name,
          quantity: scaledQty,
          unit: item.unit,
          unitPrice: item.unitPrice,
          category: item.category,
          totalPrice: scaledPrice,
          originalUnitPrice: item.unitPrice, // Keep track of base cost
          isChecked: false
        };
      }
    });
  });

  const groceryList = Object.values(groceryMap);
  const totalCost = groceryList.reduce((sum, item) => sum + item.totalPrice, 0);

  // 4. Budget feasibility evaluation
  const budgetFeasible = totalCost <= budget;
  const costDifference = Math.round((totalCost - budget) * 100) / 100;

  return {
    success: true,
    dayContext: {
      isWorkout,
      isBusy,
      isCozy,
      modifications: planModifications
    },
    meals,
    groceryList,
    substitutions: substitutionsList,
    budgetSummary: {
      targetBudget: parseFloat(budget),
      totalEstimatedCost: Math.round(totalCost * 100) / 100,
      isFeasible: budgetFeasible,
      difference: costDifference,
      householdSize
    }
  };
}
