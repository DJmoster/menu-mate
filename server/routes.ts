import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description?: string;
}

interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  restaurantId: string;
  restaurantName: string;
  dietaryTags: string[];
}

const mockRestaurants: Restaurant[] = [
  { id: "bella-italia", name: "Bella Italia", cuisine: "Italian", rating: 4.8, description: "Authentic Italian cuisine with homemade pasta and wood-fired pizzas" },
  { id: "sakura-sushi", name: "Sakura Sushi", cuisine: "Japanese", rating: 4.6, description: "Fresh sushi and traditional Japanese dishes" },
  { id: "el-toro", name: "El Toro", cuisine: "Mexican", rating: 4.5, description: "Bold Mexican flavors with authentic recipes" },
  { id: "golden-dragon", name: "Golden Dragon", cuisine: "Chinese", rating: 4.7, description: "Traditional Chinese cuisine with Cantonese specialties" },
  { id: "le-petit", name: "Le Petit Bistro", cuisine: "French", rating: 4.9, description: "Classic French bistro fare with elegant ambiance" },
  { id: "tandoori", name: "Tandoori Nights", cuisine: "Indian", rating: 4.4, description: "Aromatic Indian dishes cooked in traditional tandoor" },
];

const mockDishes: Dish[] = [
  { id: "1", name: "Bruschetta", description: "Grilled bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil", price: 12.99, category: "Appetizers", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian", "vegan"] },
  { id: "2", name: "Antipasto Platter", description: "Selection of cured Italian meats, artisan cheeses, olives, and grissini", price: 16.99, category: "Appetizers", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: [] },
  { id: "3", name: "Caprese Salad", description: "Fresh mozzarella, vine-ripened tomatoes, basil, and balsamic reduction", price: 14.99, category: "Appetizers", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian", "gluten-free"] },
  { id: "4", name: "Margherita Pizza", description: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil", price: 18.99, category: "Pizza", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian"] },
  { id: "5", name: "Quattro Formaggi", description: "Four cheese pizza with mozzarella, gorgonzola, parmesan, and fontina", price: 21.99, category: "Pizza", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian"] },
  { id: "6", name: "Diavola", description: "Spicy salami, San Marzano tomatoes, mozzarella, chili flakes", price: 20.99, category: "Pizza", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["spicy"] },
  { id: "7", name: "Carbonara", description: "Spaghetti with guanciale, egg yolk, pecorino romano, black pepper", price: 21.99, category: "Pasta", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: [] },
  { id: "8", name: "Cacio e Pepe", description: "Tonnarelli pasta, pecorino romano, cracked black pepper", price: 19.99, category: "Pasta", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian"] },
  { id: "9", name: "Penne Arrabbiata", description: "Penne with spicy tomato sauce, garlic, and fresh parsley", price: 17.99, category: "Pasta", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian", "vegan", "spicy"] },
  { id: "10", name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa powder", price: 9.99, category: "Desserts", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian"] },
  { id: "11", name: "Panna Cotta", description: "Silky Italian cream dessert with berry compote", price: 8.99, category: "Desserts", restaurantId: "bella-italia", restaurantName: "Bella Italia", dietaryTags: ["vegetarian", "gluten-free"] },
  { id: "20", name: "Dragon Roll", description: "Eel, cucumber, avocado topped with thinly sliced avocado", price: 16.99, category: "Sushi Rolls", restaurantId: "sakura-sushi", restaurantName: "Sakura Sushi", dietaryTags: ["gluten-free"] },
  { id: "21", name: "Salmon Sashimi", description: "Fresh Atlantic salmon, 8 pieces", price: 18.99, category: "Sashimi", restaurantId: "sakura-sushi", restaurantName: "Sakura Sushi", dietaryTags: ["gluten-free"] },
  { id: "22", name: "Miso Ramen", description: "Rich miso broth with chashu pork, soft egg, and noodles", price: 15.99, category: "Noodles", restaurantId: "sakura-sushi", restaurantName: "Sakura Sushi", dietaryTags: [] },
  { id: "30", name: "Tacos al Pastor", description: "Marinated pork with pineapple, onion, cilantro on corn tortillas", price: 14.99, category: "Tacos", restaurantId: "el-toro", restaurantName: "El Toro", dietaryTags: ["gluten-free"] },
  { id: "31", name: "Guacamole", description: "Fresh avocado with lime, cilantro, and jalapeño", price: 10.99, category: "Appetizers", restaurantId: "el-toro", restaurantName: "El Toro", dietaryTags: ["vegetarian", "vegan", "gluten-free"] },
  { id: "32", name: "Churros", description: "Crispy fried dough with cinnamon sugar and chocolate sauce", price: 8.99, category: "Desserts", restaurantId: "el-toro", restaurantName: "El Toro", dietaryTags: ["vegetarian"] },
  { id: "40", name: "Kung Pao Chicken", description: "Diced chicken with peanuts, vegetables, and spicy sauce", price: 16.99, category: "Main", restaurantId: "golden-dragon", restaurantName: "Golden Dragon", dietaryTags: ["spicy"] },
  { id: "41", name: "Dim Sum Platter", description: "Assorted steamed dumplings with dipping sauces", price: 18.99, category: "Appetizers", restaurantId: "golden-dragon", restaurantName: "Golden Dragon", dietaryTags: [] },
  { id: "42", name: "Peking Duck", description: "Whole roasted duck with pancakes, scallions, and hoisin", price: 48.99, category: "Specialty", restaurantId: "golden-dragon", restaurantName: "Golden Dragon", dietaryTags: [] },
  { id: "50", name: "French Onion Soup", description: "Classic soup with caramelized onions and gruyère crouton", price: 12.99, category: "Starters", restaurantId: "le-petit", restaurantName: "Le Petit Bistro", dietaryTags: ["vegetarian"] },
  { id: "51", name: "Coq au Vin", description: "Braised chicken in red wine with mushrooms and pearl onions", price: 28.99, category: "Main", restaurantId: "le-petit", restaurantName: "Le Petit Bistro", dietaryTags: ["gluten-free"] },
  { id: "52", name: "Crème Brûlée", description: "Vanilla custard with caramelized sugar crust", price: 11.99, category: "Desserts", restaurantId: "le-petit", restaurantName: "Le Petit Bistro", dietaryTags: ["vegetarian", "gluten-free"] },
  { id: "60", name: "Butter Chicken", description: "Tender chicken in creamy tomato sauce with aromatic spices", price: 17.99, category: "Main", restaurantId: "tandoori", restaurantName: "Tandoori Nights", dietaryTags: ["gluten-free"] },
  { id: "61", name: "Samosas", description: "Crispy pastries filled with spiced potatoes and peas", price: 8.99, category: "Appetizers", restaurantId: "tandoori", restaurantName: "Tandoori Nights", dietaryTags: ["vegetarian", "vegan"] },
  { id: "62", name: "Lamb Biryani", description: "Fragrant basmati rice with tender lamb and aromatic spices", price: 22.99, category: "Rice", restaurantId: "tandoori", restaurantName: "Tandoori Nights", dietaryTags: ["gluten-free"] },
];

const cuisineKeywords: Record<string, string[]> = {
  "bella-italia": ["italian", "italy", "pasta", "pizza", "tiramisu", "carbonara", "bruschetta", "mediterranean"],
  "sakura-sushi": ["japanese", "japan", "sushi", "sashimi", "ramen", "asian", "fish", "seafood"],
  "el-toro": ["mexican", "mexico", "tacos", "guacamole", "spicy", "latin"],
  "golden-dragon": ["chinese", "china", "asian", "dim sum", "duck", "noodles", "stir fry"],
  "le-petit": ["french", "france", "bistro", "elegant", "romantic", "wine", "fine dining"],
  "tandoori": ["indian", "india", "curry", "spicy", "tandoor", "biryani", "masala"],
};

function keywordSearch(query: string): { restaurants: Restaurant[], dishes: Dish[], aiSummary: string | null } {
  const lowerQuery = query.toLowerCase();
  const words = lowerQuery.split(/\s+/);
  
  const matchedRestaurantIds = new Set<string>();
  const matchedDishIds = new Set<string>();
  
  for (const [restaurantId, keywords] of Object.entries(cuisineKeywords)) {
    for (const word of words) {
      if (keywords.some(kw => kw.includes(word) || word.includes(kw))) {
        matchedRestaurantIds.add(restaurantId);
      }
    }
  }
  
  for (const restaurant of mockRestaurants) {
    if (restaurant.name.toLowerCase().includes(lowerQuery) ||
        restaurant.cuisine.toLowerCase().includes(lowerQuery) ||
        (restaurant.description && restaurant.description.toLowerCase().includes(lowerQuery))) {
      matchedRestaurantIds.add(restaurant.id);
    }
  }
  
  const dietaryKeywords = ["vegetarian", "vegan", "gluten-free", "gluten free", "spicy", "hot"];
  const requestedDietary: string[] = [];
  for (const word of words) {
    for (const dk of dietaryKeywords) {
      if (dk.includes(word) || word.includes(dk.replace("-", ""))) {
        requestedDietary.push(dk.replace(" ", "-"));
      }
    }
  }
  
  for (const dish of mockDishes) {
    const dishText = `${dish.name} ${dish.description} ${dish.category}`.toLowerCase();
    let matches = false;
    
    for (const word of words) {
      if (word.length >= 3 && dishText.includes(word)) {
        matches = true;
        break;
      }
    }
    
    if (requestedDietary.length > 0) {
      const hasDietary = requestedDietary.some(dt => 
        dish.dietaryTags.some(tag => tag.includes(dt) || dt.includes(tag))
      );
      if (hasDietary) matches = true;
    }
    
    if (matchedRestaurantIds.has(dish.restaurantId)) {
      matches = true;
    }
    
    if (matches) {
      matchedDishIds.add(dish.id);
    }
  }
  
  const restaurants = matchedRestaurantIds.size > 0
    ? mockRestaurants.filter(r => matchedRestaurantIds.has(r.id))
    : mockRestaurants;
    
  const dishes = Array.from(matchedDishIds)
    .map(id => mockDishes.find(d => d.id === id)!)
    .filter(Boolean)
    .slice(0, 6);
  
  let summary: string | null = null;
  if (matchedRestaurantIds.size > 0 || dishes.length > 0) {
    const cuisines = Array.from(new Set(restaurants.map(r => r.cuisine))).join(", ");
    summary = `Found ${restaurants.length} restaurant${restaurants.length !== 1 ? 's' : ''} and ${dishes.length} dish${dishes.length !== 1 ? 'es' : ''} matching "${query}". ${cuisines ? `Cuisines: ${cuisines}.` : ''}`;
  }
  
  return { restaurants, dishes, aiSummary: summary };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/search", async (req: Request, res: Response) => {
    try {
      const { query } = req.body;
      
      if (!query || typeof query !== "string" || query.trim().length < 2) {
        return res.json({ 
          restaurants: mockRestaurants, 
          dishes: [], 
          aiSummary: null 
        });
      }

      let useAI = true;
      if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.length < 10) {
        useAI = false;
      }

      if (!useAI) {
        const result = keywordSearch(query);
        return res.json(result);
      }

      try {
        const systemPrompt = `You are a helpful food recommendation assistant. Given a user's search query about food or restaurants, analyze their intent and return a JSON response with:
1. "matchedRestaurantIds": array of restaurant IDs that best match (from: ${mockRestaurants.map(r => r.id).join(", ")})
2. "matchedDishIds": array of dish IDs that best match (from: ${mockDishes.map(d => d.id).join(", ")})
3. "summary": a brief, friendly 1-2 sentence response about what you found

Available restaurants:
${mockRestaurants.map(r => `- ${r.id}: ${r.name} (${r.cuisine}) - ${r.description}`).join("\n")}

Available dishes:
${mockDishes.map(d => `- ${d.id}: ${d.name} at ${d.restaurantName} - ${d.description} [${d.dietaryTags.join(", ")}]`).join("\n")}

Consider:
- Cuisine type preferences
- Dietary requirements (vegetarian, vegan, gluten-free, spicy preferences)
- Specific dish types or ingredients mentioned
- Price sensitivity if mentioned
- Special occasions or moods

Return ONLY valid JSON, no markdown formatting.`;

        const completion = await openai.chat.completions.create({
          model: "openai/gpt-oss-120b:free",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: query }
          ],
          temperature: 0.7,
          max_tokens: 500,
        });

        const responseText = completion.choices[0]?.message?.content || "";
        
        let matchedRestaurantIds: string[] = [];
        let matchedDishIds: string[] = [];
        let aiSummary: string | null = null;

        const cleanedResponse = responseText.replace(/```json\n?|\n?```/g, "").trim();
        try {
          const parsed = JSON.parse(cleanedResponse);
          matchedRestaurantIds = Array.isArray(parsed.matchedRestaurantIds) ? parsed.matchedRestaurantIds : [];
          matchedDishIds = Array.isArray(parsed.matchedDishIds) ? parsed.matchedDishIds.map((id: unknown) => String(id)) : [];
          aiSummary = typeof parsed.summary === "string" ? parsed.summary : null;
        } catch (parseError) {
          console.log("Failed to parse AI response as JSON, using keyword search");
          const result = keywordSearch(query);
          return res.json(result);
        }

        const restaurants = matchedRestaurantIds.length > 0
          ? mockRestaurants.filter(r => matchedRestaurantIds.includes(r.id))
          : mockRestaurants;

        const dishes = matchedDishIds.length > 0
          ? mockDishes.filter(d => matchedDishIds.includes(d.id))
          : [];

        return res.json({ restaurants, dishes, aiSummary });
      } catch (aiError) {
        console.log("AI search failed, falling back to keyword search:", aiError);
        const result = keywordSearch(query);
        return res.json(result);
      }
    } catch (error) {
      console.error("Search error:", error);
      const result = keywordSearch(req.body?.query || "");
      return res.json(result);
    }
  });

  app.get("/api/restaurants", (_req: Request, res: Response) => {
    res.json(mockRestaurants);
  });

  app.get("/api/restaurants/:id/dishes", (req: Request, res: Response) => {
    const { id } = req.params;
    const dishes = mockDishes.filter(d => d.restaurantId === id);
    res.json(dishes);
  });

  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message, language = "en", conversationHistory = [], restaurantId } = req.body;
      
      if (!message || typeof message !== "string" || message.trim().length < 1) {
        return res.status(400).json({ error: "Message is required" });
      }

      const isUkrainian = language === "uk";
      
      // Filter dishes by restaurant if restaurantId is provided
      const filteredDishes = restaurantId 
        ? mockDishes.filter(d => d.restaurantId === restaurantId)
        : mockDishes;
      
      const currentRestaurant = restaurantId 
        ? mockRestaurants.find(r => r.id === restaurantId)
        : null;
      
      const dishesInfo = filteredDishes.map(d => ({
        id: d.id,
        name: d.name,
        description: d.description,
        price: d.price,
        category: d.category,
        restaurantId: d.restaurantId,
        restaurantName: d.restaurantName,
        dietaryTags: d.dietaryTags
      }));

      // Only include restaurants info if not in restaurant-specific mode
      const restaurantsInfo = restaurantId ? [] : mockRestaurants.map(r => ({
        id: r.id,
        name: r.name,
        cuisine: r.cuisine,
        rating: r.rating,
        description: r.description
      }));

      const restaurantContext = currentRestaurant 
        ? `You are helping a customer at "${currentRestaurant.name}" (${currentRestaurant.cuisine} cuisine). 
You can ONLY recommend dishes from this restaurant's menu. Do NOT recommend other restaurants.`
        : `You are a general menu assistant for a multi-restaurant platform.
You can recommend dishes from any restaurant and help users discover restaurants.`;

      const systemPrompt = `You are a helpful, friendly AI menu assistant.

${restaurantContext}

RESPONSE LANGUAGE: ${isUkrainian ? "Ukrainian (Українська)" : "English"}
IMPORTANT: You MUST respond entirely in ${isUkrainian ? "Ukrainian" : "English"}.

${!restaurantId ? `Available restaurants:
${JSON.stringify(restaurantsInfo, null, 2)}` : ''}

Available dishes${currentRestaurant ? ` at ${currentRestaurant.name}` : ''}:
${JSON.stringify(dishesInfo, null, 2)}

Your response MUST be valid JSON with this structure:
{
  "text": "Your brief conversational response",
  "recommendedDishes": ["id1", "id2", ...] or [],
  "recommendedRestaurants": ["restaurantId1", ...] or []
}

${restaurantId ? `RESTAURANT-SPECIFIC MODE:
- You are helping a customer browse the menu at ${currentRestaurant?.name}
- ONLY recommend dishes from this restaurant (IDs: ${filteredDishes.map(d => d.id).join(', ')})
- Do NOT include any restaurant recommendations - leave recommendedRestaurants as []
- Focus on helping the customer find dishes that match their preferences from this menu` : `WHEN TO RECOMMEND WHAT:
- RESTAURANT queries (cuisine type, restaurant name, "where to eat", "best restaurant for X"): 
  Include restaurant IDs in recommendedRestaurants, and optionally include top dishes from those restaurants
- DISH queries (specific food, dietary restrictions, price range, "what to eat", "recommend dishes"):
  Include dish IDs in recommendedDishes
- MIXED queries: Include both restaurants AND dishes as appropriate`}

CRITICAL RULES:
- Put IDs ONLY in the arrays, NEVER in the "text" field
- NEVER write "ID: 1" or mention IDs in text - cards display automatically
- Keep "text" brief and conversational - detailed info appears on cards
- For dish queries, ALWAYS include at least 2-4 dishes in recommendedDishes

Return ONLY valid JSON, no markdown code blocks.`;

      const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
        { role: "system", content: systemPrompt }
      ];

      for (const msg of conversationHistory.slice(-6)) {
        messages.push({
          role: msg.role as "user" | "assistant",
          content: msg.content
        });
      }

      messages.push({ role: "user", content: message });

      try {
        const completion = await openai.chat.completions.create({
          model: "openai/gpt-4o-mini",
          messages,
          temperature: 0.7,
          max_tokens: 800,
        });

        const responseText = completion.choices[0]?.message?.content || "";
        
        const cleanedResponse = responseText.replace(/```json\n?|\n?```/g, "").trim();
        
        let parsed: { text?: string; recommendedDishes?: string[]; recommendedRestaurants?: string[] };
        try {
          parsed = JSON.parse(cleanedResponse);
        } catch (parseError) {
          // AI might return multiple JSON objects or malformed JSON
          // Try to extract the first JSON object and combine results
          const jsonObjects = cleanedResponse.match(/\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g);
          
          if (jsonObjects && jsonObjects.length > 0) {
            const allDishes: string[] = [];
            const allRestaurants: string[] = [];
            const textParts: string[] = [];
            
            for (const jsonStr of jsonObjects) {
              try {
                // Remove JS comments from JSON
                const cleanJson = jsonStr.replace(/\/\/[^\n]*/g, '').replace(/,\s*]/g, ']').replace(/,\s*}/g, '}');
                const obj = JSON.parse(cleanJson);
                if (obj.text) textParts.push(obj.text);
                if (Array.isArray(obj.recommendedDishes)) {
                  allDishes.push(...obj.recommendedDishes.map((id: unknown) => String(id)));
                }
                if (Array.isArray(obj.recommendedRestaurants)) {
                  allRestaurants.push(...obj.recommendedRestaurants);
                }
              } catch {
                // Skip unparseable JSON objects
              }
            }
            
            if (textParts.length > 0 || allDishes.length > 0) {
              parsed = {
                text: textParts.join(' '),
                recommendedDishes: Array.from(new Set(allDishes)),
                recommendedRestaurants: Array.from(new Set(allRestaurants))
              };
            } else {
              // Fallback: treat as plain text
              parsed = {
                text: responseText.replace(/[{}\[\]"]/g, ' ').replace(/\s+/g, ' ').trim(),
                recommendedDishes: [],
                recommendedRestaurants: []
              };
            }
          } else {
            // No JSON found, use as plain text
            parsed = {
              text: responseText,
              recommendedDishes: [],
              recommendedRestaurants: []
            };
          }
        }
        
        // Filter dishes - in restaurant-specific mode, only allow dishes from that restaurant
        const validDishIds = restaurantId 
          ? filteredDishes.map(d => d.id) 
          : mockDishes.map(d => d.id);
        
        const recommendedDishes = (parsed.recommendedDishes || [])
          .filter((id: string) => validDishIds.includes(id))
          .map((id: string) => mockDishes.find(d => d.id === id))
          .filter(Boolean)
          .slice(0, 4);

        // Force empty restaurants in restaurant-specific mode
        const recommendedRestaurants = restaurantId 
          ? []
          : (parsed.recommendedRestaurants || [])
              .map((id: string) => mockRestaurants.find(r => r.id === id))
              .filter(Boolean)
              .slice(0, 3);

        // Clean ID patterns from response text (e.g., "ID: 1", "- ID: 3")
        let cleanText = parsed.text || (isUkrainian ? "Вибачте, сталася помилка. Спробуйте ще раз." : "Sorry, something went wrong. Please try again.");
        cleanText = cleanText
          .replace(/\n?\s*-?\s*ID:\s*\d+\s*/gi, '')
          .replace(/\n?\s*\(ID:\s*\d+\)\s*/gi, '')
          .replace(/\[ID:\s*\d+\]/gi, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();

        return res.json({
          text: cleanText,
          dishes: recommendedDishes,
          restaurants: recommendedRestaurants
        });

      } catch (aiError) {
        console.error("AI chat error:", aiError);
        
        const fallbackText = isUkrainian 
          ? "Вибачте, я тимчасово недоступний. Ось деякі популярні страви, які можуть вам сподобатися:"
          : "Sorry, I'm temporarily unavailable. Here are some popular dishes you might enjoy:";
        
        // Use filtered dishes in restaurant-specific mode
        const popularDishes = filteredDishes.slice(0, 3);
        
        return res.json({
          text: fallbackText,
          dishes: popularDishes,
          restaurants: []
        });
      }
    } catch (error) {
      console.error("Chat endpoint error:", error);
      return res.status(500).json({ 
        error: "Internal server error",
        text: "Sorry, something went wrong.",
        dishes: [],
        restaurants: []
      });
    }
  });

  return httpServer;
}
