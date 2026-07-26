import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { X, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";

/**
 * CategorySelectorProps - Interface for CategorySelector component props
 */
interface CategorySelectorProps {
    selectedCategories: string[];
    onCategoriesChange: (categories: string[]) => void;
    className?: string;
}

/**
 * CategorySelector - Component for selecting paper categories
 * @param props - The props for the CategorySelector component
 * @returns CategorySelector component
 */
export const CategorySelector = ({
    selectedCategories,
    onCategoriesChange,
    className,
}: CategorySelectorProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const maxCategories = PAPER_CONSTANTS.PAPER.CATEGORIES_MAX_LENGTH;
    const canAddMore = selectedCategories.length < maxCategories;

    const query = searchQuery.toLowerCase().trim();
    const filteredCategories = query
        ? PAPER_CONSTANTS.PAPER.PREDEFINED_CATEGORIES.filter((cat) =>
            cat.toLowerCase().includes(query)
        )
        : [];

    const trimmedQuery = searchQuery.trim();
    const isCustomCategory =
        trimmedQuery &&
        !PAPER_CONSTANTS.PAPER.PREDEFINED_CATEGORIES.some(
            (cat) => cat.toLowerCase() === trimmedQuery.toLowerCase()
        );

    const isAlreadySelected = trimmedQuery
        ? selectedCategories.some(
            (cat) => cat.toLowerCase() === trimmedQuery.toLowerCase()
        )
        : false;

    const handleAddCategory = (category: string) => {
        if (!canAddMore) return;
        const trimmedCategory = category.trim();
        if (!trimmedCategory) return;
        const isDuplicate = selectedCategories.some(
            (cat) => cat.toLowerCase() === trimmedCategory.toLowerCase()
        );
        if (isDuplicate) return;
        onCategoriesChange([...selectedCategories, trimmedCategory]);
        setSearchQuery("");
        setIsOpen(false);
    };

    const handleRemoveCategory = (categoryToRemove: string) => {
        onCategoriesChange(
            selectedCategories.filter((cat) => cat !== categoryToRemove)
        );
    };

    return (
        <div className={cn("space-y-3", className)}>
            {selectedCategories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {selectedCategories.map((category) => (
                        <Badge
                            key={category}
                            variant="secondary"
                            className="gap-1 pr-1"
                        >
                            {category}
                            <button
                                type="button"
                                onClick={() => handleRemoveCategory(category)}
                                className="rounded-full p-0.5 hover:bg-muted-foreground/20"
                            >
                                <X className="size-3" />
                            </button>
                        </Badge>
                    ))}
                </div>
            )}

            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                    <div className="relative">
                        <Input
                            placeholder={
                                canAddMore
                                    ? "Add a category..."
                                    : `Max ${maxCategories} categories`
                            }
                            value={searchQuery}
                            disabled={!canAddMore}
                            onChange={(e) => {
                                const value = e.target.value;
                                setSearchQuery(value);
                                setIsOpen(!!value.trim());
                            }}
                            onFocus={() => {
                                if (searchQuery.trim()) setIsOpen(true);
                            }}
                        />
                    </div>
                </PopoverTrigger>
                <PopoverContent
                    className="w-[var(--radix-popover-trigger-width)] p-2"
                    align="start"
                    onOpenAutoFocus={(e) => e.preventDefault()}
                >
                    <div className="max-h-48 overflow-y-auto space-y-1">
                        {filteredCategories.map((category) => {
                            const selected = selectedCategories.some(
                                (cat) =>
                                    cat.toLowerCase() ===
                                    category.toLowerCase()
                            );
                            return (
                                <Button
                                    key={category}
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={selected || !canAddMore}
                                    className="w-full justify-start"
                                    onClick={() => handleAddCategory(category)}
                                >
                                    {category}
                                </Button>
                            );
                        })}
                        {isCustomCategory && !isAlreadySelected && (
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                disabled={!canAddMore}
                                className="w-full justify-start"
                                onClick={() => handleAddCategory(trimmedQuery)}
                            >
                                <Plus className="size-3.5 mr-2" />
                                Add &quot;{trimmedQuery}&quot;
                            </Button>
                        )}
                        {query &&
                            filteredCategories.length === 0 &&
                            !isCustomCategory && (
                                <p className="text-xs text-muted-foreground px-2 py-1.5">
                                    No matching categories
                                </p>
                            )}
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
};
