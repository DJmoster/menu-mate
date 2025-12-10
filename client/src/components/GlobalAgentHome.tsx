import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Search, Sun, Moon, Loader2 } from "lucide-react";
import RestaurantCard, { type RestaurantData } from "./RestaurantCard";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";

interface DishResult {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  restaurantId: string;
  restaurantName: string;
  dietaryTags: string[];
}

interface SearchResult {
  restaurants: RestaurantData[];
  dishes: DishResult[];
  aiSummary: string | null;
}

interface GlobalAgentHomeProps {
  restaurants: RestaurantData[];
  onRestaurantChat: (restaurant: RestaurantData) => void;
  onRestaurantView: (restaurant: RestaurantData) => void;
  onGlobalChat: () => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export default function GlobalAgentHome({
  restaurants,
  onRestaurantChat,
  onRestaurantView,
  onGlobalChat,
  isDarkMode = false,
  onToggleTheme,
}: GlobalAgentHomeProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = useCallback(async (query: string) => {
    if (query.trim().length < 2) {
      setSearchResults(null);
      setHasSearched(false);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (response.ok) {
        const data = await response.json();
        setSearchResults(data);
      } else {
        setSearchResults(null);
      }
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    performSearch(searchQuery);
  }, [performSearch, searchQuery]);

  const displayRestaurants = searchResults?.restaurants || restaurants;
  const displayDishes = searchResults?.dishes || [];
  const aiSummary = searchResults?.aiSummary;
  
  const { t, formatPrice, translateTag } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[50vh] bg-gradient-to-br from-primary/20 via-primary/10 to-background overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              data-testid="button-theme-toggle"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-hero-title">
            {t.heroTitle}
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md">
            {t.heroSubtitle}
          </p>
          <div className="w-full max-w-md">
            <form onSubmit={handleSubmit}>
              <div className="relative h-14">
                {isSearching ? (
                  <Loader2 className="absolute left-4 inset-y-0 my-auto w-5 h-5 text-primary animate-spin" />
                ) : (
                  <Search className="absolute left-4 inset-y-0 my-auto w-5 h-5 text-muted-foreground pointer-events-none" />
                )}
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="pl-12 pr-4 h-full rounded-full text-base w-full"
                  data-testid="input-search-restaurants"
                />
              </div>
            </form>
            <Button
              className="w-full mt-4 rounded-full"
              size="lg"
              onClick={onGlobalChat}
              data-testid="button-global-chat"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              {t.chatWithAI}
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 py-8">
        {aiSummary && hasSearched && (
          <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm" data-testid="text-ai-summary">{aiSummary}</p>
            </div>
          </div>
        )}

        {displayDishes.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t.recommendedDishes}</h2>
            <div className="grid gap-3">
              {displayDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="p-4 rounded-lg bg-card border border-border hover-elevate cursor-pointer"
                  onClick={() => {
                    const restaurant = restaurants.find(r => r.id === dish.restaurantId);
                    if (restaurant) onRestaurantView(restaurant);
                  }}
                  data-testid={`card-dish-${dish.id}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-medium">{dish.name}</h3>
                        {dish.dietaryTags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {translateTag(tag)}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-1">
                        {dish.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.at} <span className="font-medium text-foreground">{dish.restaurantName}</span>
                      </p>
                    </div>
                    <span className="font-semibold text-primary whitespace-nowrap">
                      {formatPrice(dish.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <h2 className="text-xl font-semibold mb-6">
          {hasSearched && searchQuery.trim() ? t.matchingRestaurants : t.partnerRestaurants}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onChatClick={onRestaurantChat}
              onViewClick={onRestaurantView}
            />
          ))}
        </div>
        {displayRestaurants.length === 0 && hasSearched && (
          <div className="text-center py-12 text-muted-foreground">
            {t.noRestaurantsFound}
          </div>
        )}
      </div>

      <footer className="px-4 py-6 text-center border-t">
        <p className="text-xs text-muted-foreground">
          {t.poweredBy}{" "}
          <span className="font-medium text-foreground">AI Menu Agent</span>
        </p>
      </footer>
    </div>
  );
}
