import QuickActionChips from "../QuickActionChips";

export default function QuickActionChipsExample() {
  return (
    <div className="p-4">
      <QuickActionChips
        actions={["Tell me more", "Dietary options", "What's popular", "Specials today"]}
        onActionClick={(action) => console.log("Action:", action)}
      />
    </div>
  );
}
