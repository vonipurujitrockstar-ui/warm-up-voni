import { generateLocalPlan } from './mockPlans';

export async function generateAiPlan(inputs, apiKey) {
  if (!apiKey) {
    return generateLocalPlan(inputs);
  }

  const {
    dayDescription = "",
    diet = "none",
    budget = 40,
    householdSize = 2,
    skillLevel = "Beginner",
    timeAvailable = "Moderate"
  } = inputs;

  const systemInstruction = `You are a professional chef and nutritional meal planner.
Generate a structured daily meal plan (Breakfast, Lunch, and Dinner) tailored to the user's day description, dietary preference, budget, household size, cooking skill level, and time availability.

You MUST respond with a single, valid JSON object matching the following structure:
{
  "success": true,
  "dayContext": {
    "isWorkout": boolean (true if the day description implies physical exercise/workout),
    "isBusy": boolean (true if the day description implies busy, rushed, or heavy workload),
    "isCozy": boolean (true if the day description implies cozy, cold, rainy, relaxing, or social event),
    "modifications": string[] (brief descriptions of adjustments made to the meals based on the day description, e.g. "Increased protein by 20% for gym day", "Simplified preparation steps for busy workday")
  },
  "meals": [
    {
      "id": string (unique slug like "spinach_omelette"),
      "name": string (appealing recipe name),
      "type": "breakfast" | "lunch" | "dinner",
      "description": string (short appetizing description of the meal),
      "prepTime": number (preparation time in minutes),
      "cookTime": number (cooking time in minutes),
      "skillLevel": "Beginner" | "Intermediate" | "Chef",
      "calories": number,
      "protein": number (grams of protein),
      "carbs": number (grams of carbs),
      "fat": number (grams of fat),
      "tags": string[] (e.g. "quick", "vegan", "high-protein", "comfort"),
      "instructions": [
        { "text": string (step instruction), "wait": number (waiting/simmering/baking time in minutes, 0 if none) }
      ],
      "groceryItems": [
        { "name": string, "quantity": number, "unit": string (e.g. "g", "ml", "slices", "pcs", "can"), "unitPrice": number (estimated cost per item scaled for one person), "category": "Produce" | "Pantry" | "Meat/Poultry" | "Seafood" | "Dairy/Eggs" | "Bakery" }
      ],
      "substitutions": [
        { "original": string (ingredient name), "alternative": string (substitute ingredient), "reason": string (why this substitution is useful) }
      ]
    }
  ],
  "groceryList": [
    {
      "name": string (grocery name),
      "quantity": number (total quantity accumulated and scaled for the householdSize),
      "unit": string,
      "unitPrice": number (base unit price),
      "category": string,
      "totalPrice": number (total cost for this item = quantity * unitPrice, rounded to 2 decimal places),
      "isChecked": false
    }
  ],
  "substitutions": [
    { "original": string, "alternative": string, "reason": string }
  ],
  "budgetSummary": {
    "targetBudget": number (the user's budget input),
    "totalEstimatedCost": number (sum of all grocery items' totalPrices),
    "isFeasible": boolean (true if totalEstimatedCost <= targetBudget),
    "difference": number (totalEstimatedCost - targetBudget),
    "householdSize": number
  }
}

CRITICAL RULES:
1. Ensure all grocery quantities and prices are SCALED for a household size of ${householdSize} people.
2. The totalEstimatedCost must be the exact sum of all items in the groceryList.
3. Keep the estimated ingredient unitPrices realistic (e.g., $1-3 for produce, $3-8 for meats, etc.).
4. The instructions must have realistic times. The 'wait' parameter is used for hands-off wait times (e.g., baking, simmering, boiling).
5. If the user's day is busy or time is 'Quick', shorten prep/cook times and suggest low-effort meals.
6. If the user's day involves a workout, boost protein in meals (higher protein content, e.g. eggs, chicken, tofu, lentils).
7. If the budget is tight, optimize recipes to use low-cost staple ingredients (like rice, beans, eggs, frozen veggies) and ensure the total estimated cost fits within or near the target budget.`;

  const userPrompt = `Generate a cooking plan for a household of ${householdSize} people.
Day description: "${dayDescription}"
Dietary preference: ${diet}
Cooking skill level: ${skillLevel}
Time available: ${timeAvailable}
Target budget limit: $${budget}`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }]
          }
        ],
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textContent) {
      throw new Error("Empty response from Gemini API");
    }

    const result = JSON.parse(textContent);
    return result;
  } catch (error) {
    console.error("Gemini API error, falling back to local engine:", error);
    const fallback = generateLocalPlan(inputs);
    fallback.apiWarning = "Failed to fetch from Gemini API. Displaying simulated plan instead. Check your API key and connection.";
    return fallback;
  }
}
