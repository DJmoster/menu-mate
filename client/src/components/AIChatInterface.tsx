import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { X, Send, Sparkles } from "lucide-react";
import ChatMessage, { type ChatMessageData } from "./ChatMessage";
import QuickActionChips from "./QuickActionChips";
import ChatMenuCard, { type ChatMenuItemData } from "./ChatMenuCard";
import ChatRestaurantCard, { type ChatRestaurantData } from "./ChatRestaurantCard";
import MenuItemModal, { type MenuItemDetail } from "./MenuItemModal";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";
import type { DietaryTag } from "./DietaryTags";

interface AIChatInterfaceProps {
  restaurantName?: string;
  restaurantId?: string;
  onClose: () => void;
  isGlobalMode?: boolean;
}

interface MessageWithCards extends ChatMessageData {
  menuCards?: ChatMenuItemData[];
  restaurantCards?: ChatRestaurantData[];
}

interface ApiDish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  restaurantId: string;
  restaurantName: string;
  dietaryTags: string[];
}

interface ApiRestaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description?: string;
}

export default function AIChatInterface({ restaurantName, restaurantId, onClose, isGlobalMode = false }: AIChatInterfaceProps) {
  const [messages, setMessages] = useState<MessageWithCards[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItemDetail | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t, language } = useI18n();
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      let welcomeText: string;
      
      if (restaurantId && restaurantName) {
        welcomeText = language === "uk" 
          ? `Вітаю! Я ваш AI-помічник меню ${restaurantName}. Можу допомогти знайти страви, перевірити дієтичні опції та підібрати ідеальну їжу з нашого меню. Що бажаєте сьогодні?`
          : `Welcome! I'm your AI assistant for ${restaurantName}'s menu. I can help you discover dishes, check dietary options, and find the perfect meal from our menu. What are you in the mood for today?`;
      } else {
        welcomeText = language === "uk" 
          ? "Вітаю! Я ваш AI-помічник меню. Можу допомогти знайти страви, перевірити дієтичні опції та підібрати ідеальну їжу. Що бажаєте сьогодні?"
          : "Welcome! I'm your AI menu assistant. I can help you discover dishes, check dietary options, and find the perfect meal. What are you in the mood for today?";
      }
      
      const welcomeMessage: MessageWithCards = {
        id: "1",
        role: "assistant",
        content: welcomeText,
      };
      setMessages([welcomeMessage]);
    }
  }, [language, restaurantId, restaurantName]);

  const quickActions = language === "uk" 
    ? ["Розкажи більше", "Вегетаріанські страви", "Що популярне?", "Десерти"]
    : ["Tell me more", "Vegetarian options", "What's popular?", "Desserts"];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleCardClick = (item: ChatMenuItemData) => {
    setSelectedItem(item as MenuItemDetail);
    setModalOpen(true);
  };

  const sendToApi = async (userMessage: string): Promise<{ text: string; dishes: ApiDish[]; restaurants: ApiRestaurant[] }> => {
    const conversationHistory = messages.map(m => ({
      role: m.role,
      content: m.content
    }));

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: userMessage,
        language,
        conversationHistory,
        restaurantId
      })
    });

    if (!response.ok) {
      throw new Error("Chat API failed");
    }

    return response.json();
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: MessageWithCards = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await sendToApi(inputValue);
      
      const menuCards: ChatMenuItemData[] = (response.dishes || []).map(dish => ({
        id: dish.id,
        name: dish.name,
        description: dish.description,
        price: dish.price,
        image: undefined,
        dietaryTags: dish.dietaryTags as DietaryTag[],
        ingredients: [],
        category: dish.category
      }));

      const restaurantCards: ChatRestaurantData[] = restaurantId 
        ? [] 
        : (response.restaurants || []).map(r => ({
            id: r.id,
            name: r.name,
            cuisine: r.cuisine,
            rating: r.rating,
            description: r.description
          }));

      const aiMessage: MessageWithCards = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.text,
        menuCards: menuCards.length > 0 ? menuCards : undefined,
        restaurantCards: restaurantCards.length > 0 ? restaurantCards : undefined,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: MessageWithCards = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: language === "uk" 
          ? "Вибачте, сталася помилка. Спробуйте ще раз."
          : "Sorry, something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = async (action: string) => {
    const userMessage: MessageWithCards = {
      id: Date.now().toString(),
      role: "user",
      content: action,
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await sendToApi(action);
      
      const menuCards: ChatMenuItemData[] = (response.dishes || []).map(dish => ({
        id: dish.id,
        name: dish.name,
        description: dish.description,
        price: dish.price,
        image: undefined,
        dietaryTags: dish.dietaryTags as DietaryTag[],
        ingredients: [],
        category: dish.category
      }));

      const restaurantCards: ChatRestaurantData[] = restaurantId 
        ? [] 
        : (response.restaurants || []).map(r => ({
            id: r.id,
            name: r.name,
            cuisine: r.cuisine,
            rating: r.rating,
            description: r.description
          }));

      const aiMessage: MessageWithCards = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.text,
        menuCards: menuCards.length > 0 ? menuCards : undefined,
        restaurantCards: restaurantCards.length > 0 ? restaurantCards : undefined,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: MessageWithCards = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: language === "uk" 
          ? "Вибачте, сталася помилка. Спробуйте ще раз."
          : "Sorry, something went wrong. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center justify-between gap-2 px-4 py-3 border-b">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h1 className="font-semibold text-base truncate">
              {language === "uk" ? "AI-помічник меню" : "AI Menu Assistant"}
            </h1>
            {restaurantName && !isGlobalMode && (
              <Badge variant="secondary" className="text-xs">
                {restaurantName}
              </Badge>
            )}
            {isGlobalMode && (
              <Badge variant="secondary" className="text-xs">
                {t.partnerRestaurants}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-chat"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <ScrollArea className="flex-1 px-4" ref={scrollRef}>
        <div className="py-4 flex flex-col gap-4">
          {messages.map((message) => (
            <div key={message.id}>
              <ChatMessage message={message} />
              {message.restaurantCards && message.restaurantCards.length > 0 && (
                <div className="mt-3 ml-11 flex flex-wrap gap-3">
                  {message.restaurantCards.map((restaurant) => (
                    <ChatRestaurantCard 
                      key={restaurant.id} 
                      restaurant={restaurant} 
                      onClick={() => console.log("Restaurant clicked:", restaurant.name)} 
                    />
                  ))}
                </div>
              )}
              {message.menuCards && message.menuCards.length > 0 && (
                <div className="mt-3 ml-11 flex flex-wrap gap-3">
                  {message.menuCards.map((item) => (
                    <ChatMenuCard key={item.id} item={item} onClick={handleCardClick} />
                  ))}
                </div>
              )}
              {message.role === "assistant" && message.id === messages[messages.length - 1]?.id && !isTyping && (
                <div className="mt-3 ml-11">
                  <QuickActionChips actions={quickActions} onActionClick={handleQuickAction} />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-card border rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse" />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-100" />
                  <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-pulse delay-200" />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 border-t bg-background">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2"
        >
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={language === "uk" ? "Запитайте про меню..." : "Ask about the menu..."}
            className="flex-1 rounded-full"
            data-testid="input-chat-message"
          />
          <Button
            type="submit"
            size="icon"
            className="rounded-full flex-shrink-0"
            disabled={!inputValue.trim() || isTyping}
            data-testid="button-send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>

      <MenuItemModal
        item={selectedItem}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAddToOrder={(item) => console.log("Added to order:", item.name)}
      />
    </div>
  );
}
