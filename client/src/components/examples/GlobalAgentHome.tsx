import GlobalAgentHome from "../GlobalAgentHome";
import heroImage from "@assets/generated_images/italian_restaurant_hero_image.png";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";
import carbonaraImage from "@assets/generated_images/carbonara_pasta_dish.png";

const mockRestaurants = [
  { id: "1", name: "Bella Italia", cuisine: "Italian", rating: 4.8, image: heroImage },
  { id: "2", name: "Sakura Sushi", cuisine: "Japanese", rating: 4.6, image: pizzaImage },
  { id: "3", name: "El Toro", cuisine: "Mexican", rating: 4.5, image: carbonaraImage },
  { id: "4", name: "Golden Dragon", cuisine: "Chinese", rating: 4.7, image: heroImage },
];

export default function GlobalAgentHomeExample() {
  return (
    <GlobalAgentHome
      restaurants={mockRestaurants}
      onRestaurantChat={(r) => console.log("Chat:", r.name)}
      onRestaurantView={(r) => console.log("View:", r.name)}
      onGlobalChat={() => console.log("Global chat")}
      isDarkMode={false}
      onToggleTheme={() => console.log("Toggle theme")}
    />
  );
}
