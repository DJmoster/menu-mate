import AIChatInterface from "../AIChatInterface";

export default function AIChatInterfaceExample() {
  return (
    <AIChatInterface
      restaurantName="Bella Italia"
      onClose={() => console.log("Close clicked")}
    />
  );
}
