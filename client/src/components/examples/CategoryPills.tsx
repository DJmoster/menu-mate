import { useState } from "react";
import CategoryPills from "../CategoryPills";

export default function CategoryPillsExample() {
  const [active, setActive] = useState("Appetizers");
  const categories = ["Appetizers", "Mains", "Pasta", "Pizza", "Desserts", "Drinks"];
  
  return (
    <div className="p-4">
      <CategoryPills
        categories={categories}
        activeCategory={active}
        onCategoryChange={setActive}
      />
    </div>
  );
}
