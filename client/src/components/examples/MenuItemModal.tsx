import { useState } from "react";
import MenuItemModal from "../MenuItemModal";
import { Button } from "@/components/ui/button";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";

export default function MenuItemModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <MenuItemModal
        open={open}
        onClose={() => setOpen(false)}
        item={{
          id: "1",
          name: "Margherita Pizza",
          description: "Our signature pizza with San Marzano tomatoes, fresh mozzarella, and fragrant basil leaves on our house-made crust.",
          price: 18.99,
          image: pizzaImage,
          dietaryTags: ["vegetarian"],
          ingredients: ["San Marzano tomatoes", "Fresh mozzarella", "Basil", "Extra virgin olive oil", "Sea salt"],
          category: "Pizza",
        }}
        onAddToOrder={(item) => console.log("Added:", item.name)}
      />
    </div>
  );
}
