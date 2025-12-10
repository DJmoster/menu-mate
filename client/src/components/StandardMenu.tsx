import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles } from "lucide-react";
import CategoryPills from "./CategoryPills";
import MenuItem, { type MenuItemData } from "./MenuItem";
import { useI18n, LanguageSwitcher } from "@/lib/i18n";

interface StandardMenuProps {
  restaurantName: string;
  categories: string[];
  menuItems: MenuItemData[];
  onBack: () => void;
  onAskAgent: () => void;
  onItemClick?: (item: MenuItemData) => void;
}

export default function StandardMenu({
  restaurantName,
  categories,
  menuItems,
  onBack,
  onAskAgent,
  onItemClick,
}: StandardMenuProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0] || "All");
  const { t } = useI18n();

  const filteredItems = menuItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-background border-b px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-semibold text-lg flex-1 truncate text-center" data-testid="text-menu-title">
            {restaurantName}
          </h1>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={onAskAgent}
              data-testid="button-menu-agent"
            >
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="sticky top-[57px] z-40 bg-background px-4 pt-4 pb-1 border-b">
        <CategoryPills
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      <main className="flex-1 px-4 py-4">
        <div className="flex flex-col gap-4">
          {filteredItems.map((item) => (
            <MenuItem key={item.id} item={item} onClick={onItemClick} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            {t.noItemsInCategory}
          </div>
        )}
      </main>

      <div className="fixed bottom-6 left-0 right-0 flex justify-center px-4">
        <Button
          className="rounded-full shadow-lg px-6"
          onClick={onAskAgent}
          data-testid="button-floating-agent"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          {t.askAIForHelp}
        </Button>
      </div>
    </div>
  );
}
