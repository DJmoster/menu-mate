import StandardMenu from "../StandardMenu";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";
import tiramisuImage from "@assets/generated_images/tiramisu_dessert_dish.png";
import bruschettaImage from "@assets/generated_images/bruschetta_appetizer_dish.png";
import carbonaraImage from "@assets/generated_images/carbonara_pasta_dish.png";
import wineImage from "@assets/generated_images/wine_and_antipasto.png";

import type { MenuItemData } from "../MenuItem";
import type { DietaryTag } from "../DietaryTags";

const mockItems: MenuItemData[] = [
  { id: "1", name: "Bruschetta", description: "Grilled bread topped with fresh tomatoes, basil, and garlic", price: 12.99, image: bruschettaImage, dietaryTags: ["vegetarian", "vegan"] as DietaryTag[], category: "Appetizers" },
  { id: "2", name: "Antipasto Platter", description: "Selection of cured meats, cheeses, olives, and breadsticks", price: 16.99, image: wineImage, dietaryTags: [] as DietaryTag[], category: "Appetizers" },
  { id: "3", name: "Margherita Pizza", description: "Fresh mozzarella, San Marzano tomatoes, basil", price: 18.99, image: pizzaImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Pizza" },
  { id: "4", name: "Carbonara", description: "Creamy pasta with pancetta and parmesan", price: 21.99, image: carbonaraImage, dietaryTags: [] as DietaryTag[], category: "Pasta" },
  { id: "5", name: "Tiramisu", description: "Classic Italian dessert with espresso and mascarpone", price: 9.99, image: tiramisuImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Desserts" },
];

export default function StandardMenuExample() {
  return (
    <StandardMenu
      restaurantName="Bella Italia"
      categories={["All", "Appetizers", "Pizza", "Pasta", "Desserts", "Drinks"]}
      menuItems={mockItems}
      onBack={() => console.log("Back clicked")}
      onAskAgent={() => console.log("Ask agent clicked")}
      onItemClick={(item) => console.log("Item clicked:", item.name)}
    />
  );
}
