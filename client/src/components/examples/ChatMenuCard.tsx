import ChatMenuCard from "../ChatMenuCard";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";

export default function ChatMenuCardExample() {
  return (
    <div className="p-4">
      <ChatMenuCard
        item={{
          id: "1",
          name: "Margherita Pizza",
          description: "Classic Italian pizza with fresh ingredients",
          price: 18.99,
          image: pizzaImage,
          dietaryTags: ["vegetarian"],
          ingredients: ["San Marzano tomatoes", "Fresh mozzarella", "Basil", "Olive oil"],
          category: "Pizza",
        }}
        onClick={(item) => console.log("Clicked:", item.name)}
      />
    </div>
  );
}
