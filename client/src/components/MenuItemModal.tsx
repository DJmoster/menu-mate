import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DietaryTags, { type DietaryTag } from "./DietaryTags";
import { Plus } from "lucide-react";

export interface MenuItemDetail {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  dietaryTags: DietaryTag[];
  ingredients: string[];
  category: string;
}

interface MenuItemModalProps {
  item: MenuItemDetail | null;
  open: boolean;
  onClose: () => void;
  onAddToOrder?: (item: MenuItemDetail) => void;
}

export default function MenuItemModal({ item, open, onClose, onAddToOrder }: MenuItemModalProps) {
  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        {item.image ? (
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="aspect-video w-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <span className="text-4xl text-muted-foreground">{item.name.charAt(0)}</span>
          </div>
        )}
        <div className="p-6">
          <DialogHeader className="mb-4">
            <div className="flex items-start justify-between gap-2">
              <DialogTitle className="text-xl" data-testid={`modal-title-${item.id}`}>
                {item.name}
              </DialogTitle>
              <Badge variant="secondary" className="text-lg font-bold no-default-hover-elevate">
                ${item.price.toFixed(2)}
              </Badge>
            </div>
          </DialogHeader>
          
          <p className="text-muted-foreground mb-4">{item.description}</p>
          
          <div className="mb-4">
            <DietaryTags tags={item.dietaryTags} size="md" />
          </div>

          <div className="mb-6">
            <h4 className="font-medium mb-2">Ingredients</h4>
            <div className="flex flex-wrap gap-1">
              {item.ingredients.map((ingredient, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs no-default-hover-elevate no-default-active-elevate"
                >
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <Button
            className="w-full"
            onClick={() => {
              onAddToOrder?.(item);
              onClose();
            }}
            data-testid={`button-add-order-${item.id}`}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add to Order
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
