import { Leaf, Wheat, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type DietaryTag = "vegetarian" | "vegan" | "gluten-free" | "spicy";

interface DietaryTagsProps {
  tags: DietaryTag[];
  size?: "sm" | "md";
}

const tagConfig: Record<DietaryTag, { icon: typeof Leaf; label: string; className: string }> = {
  vegetarian: { icon: Leaf, label: "Vegetarian", className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  vegan: { icon: Leaf, label: "Vegan", className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  "gluten-free": { icon: Wheat, label: "GF", className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  spicy: { icon: Flame, label: "Spicy", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
};

export default function DietaryTags({ tags, size = "sm" }: DietaryTagsProps) {
  if (!tags.length) return null;
  
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag) => {
        const config = tagConfig[tag];
        const Icon = config.icon;
        return (
          <Badge
            key={tag}
            variant="secondary"
            className={`${config.className} ${size === "sm" ? "text-xs px-1.5 py-0.5" : "text-sm px-2 py-1"} no-default-hover-elevate no-default-active-elevate`}
            data-testid={`tag-dietary-${tag}`}
          >
            <Icon className={size === "sm" ? "w-3 h-3 mr-1" : "w-4 h-4 mr-1"} />
            {config.label}
          </Badge>
        );
      })}
    </div>
  );
}
