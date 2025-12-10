import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Language = "en" | "uk";

interface Translations {
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  chatWithAI: string;
  recommendedDishes: string;
  partnerRestaurants: string;
  matchingRestaurants: string;
  noRestaurantsFound: string;
  poweredBy: string;
  at: string;
  viewMenu: string;
  chatNow: string;
  chatAboutMenu: string;
  currency: string;
  currencySymbol: string;
  browseMenu: string;
  askAIAgent: string;
  hours: string;
  location: string;
  call: string;
  featuredDishes: string;
  askAIForHelp: string;
  noItemsInCategory: string;
  all: string;
}

const translations: Record<Language, Translations> = {
  en: {
    heroTitle: "Your AI Menu Assistant",
    heroSubtitle: "Get personalized recommendations across all our partner restaurants",
    searchPlaceholder: "Try: 'I want something spicy and vegetarian' or 'Italian pasta'",
    chatWithAI: "Chat with AI Assistant",
    recommendedDishes: "Recommended Dishes",
    partnerRestaurants: "Partner Restaurants",
    matchingRestaurants: "Matching Restaurants",
    noRestaurantsFound: "No restaurants found matching your search. Try a different query!",
    poweredBy: "Powered by",
    at: "at",
    viewMenu: "View Menu",
    chatNow: "Chat Now",
    chatAboutMenu: "Chat about menu",
    currency: "USD",
    currencySymbol: "$",
    browseMenu: "Browse Menu",
    askAIAgent: "Ask AI Agent",
    hours: "Hours",
    location: "Location",
    call: "Call",
    featuredDishes: "Featured Dishes",
    askAIForHelp: "Ask AI for help",
    noItemsInCategory: "No items in this category",
    all: "All",
  },
  uk: {
    heroTitle: "Ваш AI-помічник меню",
    heroSubtitle: "Отримуйте персоналізовані рекомендації від усіх наших партнерських ресторанів",
    searchPlaceholder: "Спробуйте: 'Хочу щось гостре та вегетаріанське' або 'Італійська паста'",
    chatWithAI: "Чат з AI-помічником",
    recommendedDishes: "Рекомендовані страви",
    partnerRestaurants: "Ресторани-партнери",
    matchingRestaurants: "Знайдені ресторани",
    noRestaurantsFound: "Ресторанів за вашим запитом не знайдено. Спробуйте інший запит!",
    poweredBy: "Працює на",
    at: "у",
    viewMenu: "Меню",
    chatNow: "Чат",
    chatAboutMenu: "Чат про меню",
    currency: "UAH",
    currencySymbol: "₴",
    browseMenu: "Переглянути меню",
    askAIAgent: "Запитати AI",
    hours: "Години",
    location: "Адреса",
    call: "Дзвінок",
    featuredDishes: "Популярні страви",
    askAIForHelp: "Запитати AI допомогу",
    noItemsInCategory: "Немає страв у цій категорії",
    all: "Всі",
  },
};

const cuisineTranslations: Record<Language, Record<string, string>> = {
  en: {
    "Italian": "Italian",
    "Japanese": "Japanese",
    "Mexican": "Mexican",
    "Chinese": "Chinese",
    "French": "French",
    "Indian": "Indian",
    "Thai": "Thai",
    "American": "American",
    "Mediterranean": "Mediterranean",
    "Korean": "Korean",
    "Authentic Italian Cuisine": "Authentic Italian Cuisine",
  },
  uk: {
    "Italian": "Італійська",
    "Japanese": "Японська",
    "Mexican": "Мексиканська",
    "Chinese": "Китайська",
    "French": "Французька",
    "Indian": "Індійська",
    "Thai": "Тайська",
    "American": "Американська",
    "Mediterranean": "Середземноморська",
    "Korean": "Корейська",
    "Authentic Italian Cuisine": "Автентична італійська кухня",
  },
};

const categoryTranslations: Record<Language, Record<string, string>> = {
  en: {
    "All": "All",
    "Appetizers": "Appetizers",
    "Pizza": "Pizza",
    "Pasta": "Pasta",
    "Desserts": "Desserts",
    "Drinks": "Drinks",
    "Main Courses": "Main Courses",
    "Salads": "Salads",
    "Soups": "Soups",
    "Seafood": "Seafood",
    "Meat": "Meat",
    "Vegetarian": "Vegetarian",
  },
  uk: {
    "All": "Всі",
    "Appetizers": "Закуски",
    "Pizza": "Піца",
    "Pasta": "Паста",
    "Desserts": "Десерти",
    "Drinks": "Напої",
    "Main Courses": "Основні страви",
    "Salads": "Салати",
    "Soups": "Супи",
    "Seafood": "Морепродукти",
    "Meat": "М'ясо",
    "Vegetarian": "Вегетаріанське",
  },
};

const tagTranslations: Record<Language, Record<string, string>> = {
  en: {
    vegetarian: "vegetarian",
    vegan: "vegan",
    "gluten-free": "gluten-free",
    spicy: "spicy",
    organic: "organic",
    halal: "halal",
    kosher: "kosher",
  },
  uk: {
    vegetarian: "вегетаріанське",
    vegan: "веганське",
    "gluten-free": "без глютену",
    spicy: "гостре",
    organic: "органічне",
    halal: "халяль",
    kosher: "кошерне",
  },
};

const USD_TO_UAH = 41.5;

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  formatPrice: (usdPrice: number) => string;
  translateTag: (tag: string) => string;
  translateCuisine: (cuisine: string) => string;
  translateCategory: (category: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("language") as Language;
      return saved || "en";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = translations[language];

  const formatPrice = (usdPrice: number): string => {
    if (language === "uk") {
      const uahPrice = usdPrice * USD_TO_UAH;
      return `${uahPrice.toFixed(0)} ₴`;
    }
    return `$${usdPrice.toFixed(2)}`;
  };

  const translateTag = (tag: string): string => {
    return tagTranslations[language][tag.toLowerCase()] || tag;
  };

  const translateCuisine = (cuisine: string): string => {
    return cuisineTranslations[language][cuisine] || cuisine;
  };

  const translateCategory = (category: string): string => {
    return categoryTranslations[language][category] || category;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatPrice, translateTag, translateCuisine, translateCategory }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "uk" : "en")}
      className="flex items-center gap-1.5 px-2 py-1.5 text-sm font-medium rounded-md bg-secondary hover-elevate"
      data-testid="button-language-switch"
    >
      <span className="font-semibold">{language.toUpperCase()}</span>
      <span className="text-muted-foreground text-xs">/</span>
      <span className="text-muted-foreground">{language === "en" ? "UK" : "EN"}</span>
    </button>
  );
}
