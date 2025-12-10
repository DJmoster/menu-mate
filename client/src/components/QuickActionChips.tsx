import { Button } from "@/components/ui/button";

interface QuickActionChipsProps {
  actions: string[];
  onActionClick: (action: string) => void;
}

export default function QuickActionChips({ actions, onActionClick }: QuickActionChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <Button
          key={action}
          variant="outline"
          size="sm"
          className="rounded-full text-xs"
          onClick={() => onActionClick(action)}
          data-testid={`button-quick-action-${action.toLowerCase().replace(/\s/g, "-")}`}
        >
          {action}
        </Button>
      ))}
    </div>
  );
}
