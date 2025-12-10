import RestaurantLanding from "../RestaurantLanding";
import heroImage from "@assets/generated_images/italian_restaurant_hero_image.png";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";
import tiramisuImage from "@assets/generated_images/tiramisu_dessert_dish.png";
import bruschettaImage from "@assets/generated_images/bruschetta_appetizer_dish.png";
import carbonaraImage from "@assets/generated_images/carbonara_pasta_dish.png";

export default function RestaurantLandingExample() {
  return (
    <RestaurantLanding
      restaurant={{
        name: "Bella Italia",
        cuisine: "Authentic Italian Cuisine",
        heroImage: heroImage,
        hours: "11AM - 10PM",
        location: "Downtown",
        phone: "555-0123",
        featuredItems: [
          { id: "1", name: "Margherita Pizza", image: pizzaImage, price: 18.99 },
          { id: "2", name: "Classic Tiramisu", image: tiramisuImage, price: 9.99 },
          { id: "3", name: "Bruschetta", image: bruschettaImage, price: 12.99 },
          { id: "4", name: "Carbonara", image: carbonaraImage, price: 21.99 },
        ],
      }}
      onBrowseMenu={() => console.log("Browse menu clicked")}
      onAskAgent={() => console.log("Ask agent clicked")}
    />
  );
}
