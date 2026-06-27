import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { schedule, diet, budget, fridgeItems } = await request.json();

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Groq API key is not configured in .env.local on the server." },
        { status: 500 }
      );
    }

    const prompt = `You are a professional culinary assistant. Generate a structured daily cooking meal plan and grocery to-do list based on the user's day.

User Input Parameters:
- Daily Schedule/Vibe: "${schedule}" (E.g., if they are busy/working, suggest quick, simple meals with fewer steps and less dish washing; if they are relaxed/weekend, suggest more elaborate meals).
- Dietary Profile: "${diet}" (Adhere to this strictly).
- Target Daily Budget: $${budget} (Ensure the ingredients needed are budget-friendly and sum up realistically to this range).
- Fridge items to use up: "${fridgeItems || "none"}" (Try to incorporate these into the meals to avoid food waste).

You MUST return a JSON object with the following exact schema:
{
  "mealPlan": {
    "breakfast": {
      "name": "Breakfast Dish Name",
      "description": "Short appetizing description",
      "cost": 2.50, // estimated ingredient cost in dollars
      "steps": ["Step 1 description", "Step 2 description"] // specific cooking/prep steps
    },
    "lunch": {
      "name": "Lunch Dish Name",
      "description": "Short appetizing description",
      "cost": 4.50,
      "steps": ["Step 1 description", "Step 2 description"]
    },
    "dinner": {
      "name": "Dinner Dish Name",
      "description": "Short appetizing description",
      "cost": 7.00,
      "steps": ["Step 1 description", "Step 2 description"]
    }
  },
  "groceryList": [
    { "id": "g-1", "name": "Ingredient Name 1", "amount": "quantity (e.g. 200g, 2 units)", "cost": 1.20, "checked": false },
    { "id": "g-2", "name": "Ingredient Name 2", "amount": "quantity", "cost": 0.80, "checked": false }
  ],
  "substitutions": [
    {
      "id": "sub-1",
      "original": "Ingredient Name (MUST match the name in groceryList exactly)",
      "substitute": "Name of substitute ingredient",
      "costDifference": -1.50, // negative value if cheaper, positive if more expensive
      "reason": "Brief explanation of why this is a good substitution (e.g., cheaper alternative, dairy-free)"
    }
  ],
  "budgetTips": [
    "Practical cost-saving tips specifically relevant to this meal plan or shopping"
  ]
}

Rules:
1. All ingredients in 'groceryList' must represent the items needed to prepare the breakfast, lunch, and dinner.
2. The 'cost' of each ingredient should be a realistic estimate (e.g. $0.50 for a lemon, $3.00 for chicken).
3. The 'substitutions' list should provide 2-3 logical swaps (especially helpful for meeting dietary needs or cost reduction).
4. Ensure the JSON is valid and parseable.`;

    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: {
          type: "json_object"
        },
        temperature: 0.7
      })
    });

    if (!groqResponse.ok) {
      const errText = await groqResponse.text();
      console.error("Groq API Error:", errText);
      return NextResponse.json(
        { error: `Groq API responded with status ${groqResponse.status}: ${errText}` },
        { status: groqResponse.status }
      );
    }

    const data = await groqResponse.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      return NextResponse.json(
        { error: "Empty completion response from Groq API." },
        { status: 500 }
      );
    }

    const parsedPlan = JSON.parse(content);
    return NextResponse.json(parsedPlan);
  } catch (error) {
    console.error("API Route Handler Error:", error);
    return NextResponse.json(
      { error: `Internal Server Error: ${error.message}` },
      { status: 500 }
    );
  }
}
