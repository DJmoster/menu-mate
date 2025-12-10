import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useI18n } from "@/lib/i18n";

interface CategoryPillsProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryPills({ categories, activeCategory, onCategoryChange }: CategoryPillsProps) {
  const { translateCategory } = useI18n();

  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex gap-2 pb-3">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "secondary"}
            className="rounded-full px-4 flex-shrink-0"
            onClick={() => onCategoryChange(category)}
            data-testid={`button-category-${category.toLowerCase().replace(/\s/g, "-")}`}
          >
            {translateCategory(category)}
          </Button>
        ))}
      </div>
      <ScrollBar orientation="horizontal" className="invisible" />
    </ScrollArea>
  );
}
