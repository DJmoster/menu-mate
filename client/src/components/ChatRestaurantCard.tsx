import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export interface ChatRestaurantData {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description?: string;
  image?: string;
}

interface ChatRestaurantCardProps {
  restaurant: ChatRestaurantData;
  onClick: (restaurant: ChatRestaurantData) => void;
}

export default function ChatRestaurantCard({ restaurant, onClick }: ChatRestaurantCardProps) {
  const { translateCuisine } = useI18n();
  
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer w-full max-w-[280px]"
      onClick={() => onClick(restaurant)}
      data-testid={`chat-restaurant-${restaurant.id}`}
    >
      {restaurant.image ? (
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] w-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
          <span className="text-3xl text-muted-foreground">{restaurant.name.charAt(0)}</span>
        </div>
      )}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h4 className="font-medium text-sm truncate">{restaurant.name}</h4>
          <Badge variant="secondary" className="flex-shrink-0">
            <Star className="w-3 h-3 mr-1 fill-yellow-500 text-yellow-500" />
            {restaurant.rating.toFixed(1)}
          </Badge>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
          <MapPin className="w-3 h-3" />
          <span>{translateCuisine(restaurant.cuisine)}</span>
        </div>
        {restaurant.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">
            {restaurant.description}
          </p>
        )}
      </div>
    </Card>
  );
}
