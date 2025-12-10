import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export interface RestaurantData {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  image?: string;
}

interface RestaurantCardProps {
  restaurant: RestaurantData;
  onChatClick?: (restaurant: RestaurantData) => void;
  onViewClick?: (restaurant: RestaurantData) => void;
}

export default function RestaurantCard({ restaurant, onChatClick, onViewClick }: RestaurantCardProps) {
  const { t, translateCuisine } = useI18n();
  
  return (
    <Card
      className="overflow-hidden hover-elevate"
      data-testid={`card-restaurant-${restaurant.id}`}
    >
      <div
        className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 relative cursor-pointer"
        onClick={() => onViewClick?.(restaurant)}
      >
        {restaurant.image ? (
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl text-muted-foreground">
              {restaurant.name.charAt(0)}
            </span>
          </div>
        )}
        <Badge
          variant="secondary"
          className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm"
        >
          <Star className="w-3 h-3 mr-1 fill-yellow-500 text-yellow-500" />
          {restaurant.rating.toFixed(1)}
        </Badge>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-base truncate" data-testid={`text-restaurant-name-${restaurant.id}`}>
          {restaurant.name}
        </h3>
        <p className="text-sm text-muted-foreground">{translateCuisine(restaurant.cuisine)}</p>
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-3 rounded-full"
          onClick={() => onChatClick?.(restaurant)}
          data-testid={`button-chat-${restaurant.id}`}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          {t.chatAboutMenu}
        </Button>
      </div>
    </Card>
  );
}
