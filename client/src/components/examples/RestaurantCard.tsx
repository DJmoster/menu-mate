import RestaurantCard from "../RestaurantCard";
import heroImage from "@assets/generated_images/italian_restaurant_hero_image.png";

export default function RestaurantCardExample() {
  return (
    <div className="p-4 w-48">
      <RestaurantCard
        restaurant={{
          id: "1",
          name: "Bella Italia",
          cuisine: "Italian",
          rating: 4.8,
          image: heroImage,
        }}
        onChatClick={(r) => console.log("Chat:", r.name)}
        onViewClick={(r) => console.log("View:", r.name)}
      />
    </div>
  );
}
