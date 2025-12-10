import { Card } from "@/components/ui/card";
import DietaryTags, { type DietaryTag } from "./DietaryTags";
import { useI18n } from "@/lib/i18n";

export interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  dietaryTags: DietaryTag[];
  category: string;
}

interface MenuItemProps {
  item: MenuItemData;
  onClick?: (item: MenuItemData) => void;
}

export default function MenuItem({ item, onClick }: MenuItemProps) {
  const { formatPrice } = useI18n();

  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer"
      onClick={() => onClick?.(item)}
      data-testid={`card-menu-item-${item.id}`}
    >
      <div className="flex gap-4 p-4">
        {item.image ? (
          <div className="w-24 h-24 flex-shrink-0 rounded-md overflow-hidden bg-muted">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-24 h-24 flex-shrink-0 rounded-md bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <span className="text-2xl text-muted-foreground">
              {item.name.charAt(0)}
            </span>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-base truncate" data-testid={`text-item-name-${item.id}`}>
              {item.name}
            </h3>
            <span className="font-bold text-lg flex-shrink-0" data-testid={`text-price-${item.id}`}>
              {formatPrice(item.price)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {item.description}
          </p>
          <div className="mt-2">
            <DietaryTags tags={item.dietaryTags} />
          </div>
        </div>
      </div>
    </Card>
  );
}
