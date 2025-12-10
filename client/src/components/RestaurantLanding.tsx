import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone, Sparkles, Menu, ArrowLeft } from "lucide-react";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";

interface RestaurantLandingProps {
  restaurant: {
    name: string;
    cuisine: string;
    heroImage: string;
    hours: string;
    location: string;
    phone: string;
    featuredItems: Array<{
      id: string;
      name: string;
      image: string;
      price: number;
    }>;
  };
  onBrowseMenu: () => void;
  onAskAgent: () => void;
  onBack?: () => void;
}

export default function RestaurantLanding({ restaurant, onBrowseMenu, onAskAgent, onBack }: RestaurantLandingProps) {
  const { t, formatPrice, translateCuisine } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/50 to-transparent">
        {onBack ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-white hover:bg-white/20"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        ) : (
          <div className="w-9" />
        )}
        <div className="flex-1" />
        <LanguageSwitcher />
      </header>

      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={restaurant.heroImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2" data-testid="text-restaurant-name">
            {restaurant.name}
          </h1>
          <p className="text-white/80 text-lg mb-8">{translateCuisine(restaurant.cuisine)}</p>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <Button
              size="lg"
              className="w-full rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30"
              onClick={onBrowseMenu}
              data-testid="button-browse-menu"
            >
              <Menu className="w-5 h-5 mr-2" />
              {t.browseMenu}
            </Button>
            <Button
              size="lg"
              className="w-full rounded-full"
              onClick={onAskAgent}
              data-testid="button-ask-agent"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {t.askAIAgent}
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-2">
              <Clock className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-xs text-muted-foreground">{t.hours}</span>
            <span className="text-sm font-medium">{restaurant.hours}</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-2">
              <MapPin className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-xs text-muted-foreground">{t.location}</span>
            <span className="text-sm font-medium">{restaurant.location}</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mb-2">
              <Phone className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-xs text-muted-foreground">{t.call}</span>
            <span className="text-sm font-medium">{restaurant.phone}</span>
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-4">{t.featuredDishes}</h2>
        <div className="grid grid-cols-2 gap-4">
          {restaurant.featuredItems.map((item) => (
            <div
              key={item.id}
              className="relative aspect-[4/3] rounded-lg overflow-hidden hover-elevate cursor-pointer"
              data-testid={`card-featured-${item.id}`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white font-medium text-sm truncate">{item.name}</p>
                <p className="text-white/80 text-sm">{formatPrice(item.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-6 text-center">
        <p className="text-xs text-muted-foreground">
          {t.poweredBy}{" "}
          <span className="font-medium text-foreground">AI Menu Agent</span>
        </p>
      </div>
    </div>
  );
}
