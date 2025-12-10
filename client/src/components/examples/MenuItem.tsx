import MenuItem from "../MenuItem";
import margheritaImage from "@assets/generated_images/margherita_pizza_dish.png";

export default function MenuItemExample() {
  return (
    <div className="p-4 max-w-md">
      <MenuItem
        item={{
          id: "1",
          name: "Margherita Pizza",
          description: "Fresh mozzarella, San Marzano tomatoes, basil, extra virgin olive oil on our signature crust",
          price: 18.99,
          image: margheritaImage,
          dietaryTags: ["vegetarian"],
          category: "Mains",
        }}
        onClick={(item) => console.log("Selected:", item.name)}
      />
    </div>
  );
}
