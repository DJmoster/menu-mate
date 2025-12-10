import { Card } from "@/components/ui/card";
import DietaryTags, { type DietaryTag } from "./DietaryTags";
import { useI18n } from "@/lib/i18n";

export interface ChatMenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  dietaryTags: DietaryTag[];
  ingredients: string[];
  category: string;
}

interface ChatMenuCardProps {
  item: ChatMenuItemData;
  onClick: (item: ChatMenuItemData) => void;
}

export default function ChatMenuCard({ item, onClick }: ChatMenuCardProps) {
  const { formatPrice } = useI18n();
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer w-full max-w-[280px]"
      onClick={() => onClick(item)}
      data-testid={`chat-card-${item.id}`}
    >
      {item.image ? (
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] w-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
          <span className="text-3xl text-muted-foreground">{item.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-medium text-sm truncate">{item.name}</h4>
          <span className="font-bold text-sm flex-shrink-0">{formatPrice(item.price)}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
          {item.ingredients.slice(0, 4).join(", ")}
          {item.ingredients.length > 4 && "..."}
        </p>
        <DietaryTags tags={item.dietaryTags} size="sm" />
      </div>
    </Card>
  );
}
