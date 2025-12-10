import DietaryTags from "../DietaryTags";

export default function DietaryTagsExample() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <DietaryTags tags={["vegetarian", "gluten-free"]} />
      <DietaryTags tags={["vegan", "spicy"]} size="md" />
    </div>
  );
}
