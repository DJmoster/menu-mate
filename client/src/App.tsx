import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/lib/i18n";
import NotFound from "@/pages/not-found";
import RestaurantLanding from "@/components/RestaurantLanding";
import StandardMenu from "@/components/StandardMenu";
import AIChatInterface from "@/components/AIChatInterface";
import GlobalAgentHome from "@/components/GlobalAgentHome";
import type { MenuItemData } from "@/components/MenuItem";
import type { RestaurantData } from "@/components/RestaurantCard";
import type { DietaryTag } from "@/components/DietaryTags";

import heroImage from "@assets/generated_images/italian_restaurant_hero_image.png";
import pizzaImage from "@assets/generated_images/margherita_pizza_dish.png";
import tiramisuImage from "@assets/generated_images/tiramisu_dessert_dish.png";
import bruschettaImage from "@assets/generated_images/bruschetta_appetizer_dish.png";
import carbonaraImage from "@assets/generated_images/carbonara_pasta_dish.png";
import wineImage from "@assets/generated_images/wine_and_antipasto.png";

// todo: remove mock functionality - replace with real API data
const mockRestaurant = {
  id: "bella-italia",
  name: "Bella Italia",
  cuisine: "Authentic Italian Cuisine",
  heroImage: heroImage,
  hours: "11AM - 10PM",
  location: "Downtown",
  phone: "555-0123",
  rating: 4.8,
  featuredItems: [
    { id: "1", name: "Margherita Pizza", image: pizzaImage, price: 18.99 },
    { id: "2", name: "Classic Tiramisu", image: tiramisuImage, price: 9.99 },
    { id: "3", name: "Bruschetta", image: bruschettaImage, price: 12.99 },
    { id: "4", name: "Carbonara", image: carbonaraImage, price: 21.99 },
  ],
};

const mockMenuItems: MenuItemData[] = [
  { id: "1", name: "Bruschetta", description: "Grilled bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil", price: 12.99, image: bruschettaImage, dietaryTags: ["vegetarian", "vegan"] as DietaryTag[], category: "Appetizers" },
  { id: "2", name: "Antipasto Platter", description: "Selection of cured Italian meats, artisan cheeses, olives, and grissini", price: 16.99, image: wineImage, dietaryTags: [] as DietaryTag[], category: "Appetizers" },
  { id: "3", name: "Caprese Salad", description: "Fresh mozzarella, vine-ripened tomatoes, basil, and balsamic reduction", price: 14.99, image: bruschettaImage, dietaryTags: ["vegetarian", "gluten-free"] as DietaryTag[], category: "Appetizers" },
  { id: "4", name: "Margherita Pizza", description: "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil", price: 18.99, image: pizzaImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Pizza" },
  { id: "5", name: "Quattro Formaggi", description: "Four cheese pizza with mozzarella, gorgonzola, parmesan, and fontina", price: 21.99, image: pizzaImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Pizza" },
  { id: "6", name: "Diavola", description: "Spicy salami, San Marzano tomatoes, mozzarella, chili flakes", price: 20.99, image: pizzaImage, dietaryTags: ["spicy"] as DietaryTag[], category: "Pizza" },
  { id: "7", name: "Carbonara", description: "Spaghetti with guanciale, egg yolk, pecorino romano, black pepper", price: 21.99, image: carbonaraImage, dietaryTags: [] as DietaryTag[], category: "Pasta" },
  { id: "8", name: "Cacio e Pepe", description: "Tonnarelli pasta, pecorino romano, cracked black pepper", price: 19.99, image: carbonaraImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Pasta" },
  { id: "9", name: "Penne Arrabbiata", description: "Penne with spicy tomato sauce, garlic, and fresh parsley", price: 17.99, image: carbonaraImage, dietaryTags: ["vegetarian", "vegan", "spicy"] as DietaryTag[], category: "Pasta" },
  { id: "10", name: "Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa powder", price: 9.99, image: tiramisuImage, dietaryTags: ["vegetarian"] as DietaryTag[], category: "Desserts" },
  { id: "11", name: "Panna Cotta", description: "Silky Italian cream dessert with berry compote", price: 8.99, image: tiramisuImage, dietaryTags: ["vegetarian", "gluten-free"] as DietaryTag[], category: "Desserts" },
  { id: "12", name: "Chianti Classico", description: "Glass of premium Tuscan red wine", price: 12.99, image: wineImage, dietaryTags: ["vegan", "gluten-free"] as DietaryTag[], category: "Drinks" },
  { id: "13", name: "Espresso", description: "Traditional Italian espresso", price: 3.99, image: tiramisuImage, dietaryTags: ["vegan", "gluten-free"] as DietaryTag[], category: "Drinks" },
];

const mockRestaurants: RestaurantData[] = [
  { id: "bella-italia", name: "Bella Italia", cuisine: "Italian", rating: 4.8, image: heroImage },
  { id: "sakura-sushi", name: "Sakura Sushi", cuisine: "Japanese", rating: 4.6, image: pizzaImage },
  { id: "el-toro", name: "El Toro", cuisine: "Mexican", rating: 4.5, image: carbonaraImage },
  { id: "golden-dragon", name: "Golden Dragon", cuisine: "Chinese", rating: 4.7, image: wineImage },
  { id: "le-petit", name: "Le Petit Bistro", cuisine: "French", rating: 4.9, image: heroImage },
  { id: "tandoori", name: "Tandoori Nights", cuisine: "Indian", rating: 4.4, image: bruschettaImage },
];

type View = "home" | "landing" | "menu" | "chat" | "global-chat";

function App() {
  const [currentView, setCurrentView] = useState<View>("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantData | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const handleToggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleRestaurantView = (restaurant: RestaurantData) => {
    setSelectedRestaurant(restaurant);
    setCurrentView("landing");
  };

  const handleRestaurantChat = (restaurant: RestaurantData) => {
    setSelectedRestaurant(restaurant);
    setCurrentView("chat");
  };

  const handleBrowseMenu = () => {
    setCurrentView("menu");
  };

  const handleAskAgent = () => {
    setCurrentView("chat");
  };

  const handleBack = () => {
    if (currentView === "menu" || currentView === "chat") {
      if (selectedRestaurant) {
        setCurrentView("landing");
      } else {
        setCurrentView("home");
      }
    } else if (currentView === "landing") {
      setSelectedRestaurant(null);
      setCurrentView("home");
    } else if (currentView === "global-chat") {
      setCurrentView("home");
    }
  };

  const handleGlobalChat = () => {
    setSelectedRestaurant(null);
    setCurrentView("global-chat");
  };

  // Render based on current view
  if (currentView === "global-chat") {
    return (
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <TooltipProvider>
            <AIChatInterface
              onClose={handleBack}
              isGlobalMode={true}
            />
            <Toaster />
          </TooltipProvider>
        </I18nProvider>
      </QueryClientProvider>
    );
  }

  if (currentView === "chat") {
    return (
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <TooltipProvider>
            <AIChatInterface
              restaurantName={selectedRestaurant?.name || mockRestaurant.name}
              restaurantId={selectedRestaurant?.id || mockRestaurant.id}
              onClose={handleBack}
            />
            <Toaster />
          </TooltipProvider>
        </I18nProvider>
      </QueryClientProvider>
    );
  }

  if (currentView === "menu") {
    return (
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <TooltipProvider>
            <StandardMenu
              restaurantName={selectedRestaurant?.name || mockRestaurant.name}
              categories={["All", "Appetizers", "Pizza", "Pasta", "Desserts", "Drinks"]}
              menuItems={mockMenuItems}
              onBack={handleBack}
              onAskAgent={handleAskAgent}
              onItemClick={(item) => console.log("Selected item:", item.name)}
            />
            <Toaster />
          </TooltipProvider>
        </I18nProvider>
      </QueryClientProvider>
    );
  }

  if (currentView === "landing") {
    return (
      <QueryClientProvider client={queryClient}>
        <I18nProvider>
          <TooltipProvider>
            <RestaurantLanding
              restaurant={mockRestaurant}
              onBrowseMenu={handleBrowseMenu}
              onAskAgent={handleAskAgent}
              onBack={handleBack}
            />
            <Toaster />
          </TooltipProvider>
        </I18nProvider>
      </QueryClientProvider>
    );
  }

  // Default: home view
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <TooltipProvider>
          <GlobalAgentHome
            restaurants={mockRestaurants}
            onRestaurantChat={handleRestaurantChat}
            onRestaurantView={handleRestaurantView}
            onGlobalChat={handleGlobalChat}
            isDarkMode={isDarkMode}
            onToggleTheme={handleToggleTheme}
          />
          <Toaster />
        </TooltipProvider>
      </I18nProvider>
    </QueryClientProvider>
  );
}

export default App;
