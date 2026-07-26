import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { usePaperCategories } from "@/features/papers/api/papers/hooks/usePaperCategories";

/**
 * CategorySelectorProps - Interface for CategorySelector component props
 */
interface CategorySelectorProps {
    selectedCategories: string[];
    onCategoriesChange: (categories: string[]) => void;
    className?: string;
}

/**
 * CategorySelector - Selects paper categories from the backend category list.
 * Uses an inline dropdown (not a portal popover) so focus/selection stays stable
 * while picking multiple categories.
 */
export const CategorySelector = ({
    selectedCategories,
    onCategoriesChange,
    className,
}: CategorySelectorProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const { data: categories = [], isLoading, isError } = usePaperCategories();

    const maxCategories = PAPER_CONSTANTS.PAPER.CATEGORIES_MAX_LENGTH;
    const canAddMore = selectedCategories.length < maxCategories;

    const categoryNames = useMemo(
        () => categories.map((category) => category.name).filter(Boolean),
        [categories]
    );

    const query = searchQuery.toLowerCase().trim();
    const filteredCategories = useMemo(() => {
        const available = categoryNames.filter(
            (cat) =>
                !selectedCategories.some(
                    (selected) => selected.toLowerCase() === cat.toLowerCase()
                )
        );
        if (!query) return available;
        return available.filter((cat) => cat.toLowerCase().includes(query));
    }, [categoryNames, query, selectedCategories]);

    const trimmedQuery = searchQuery.trim();
    const isCustomCategory =
        !!trimmedQuery &&
        !categoryNames.some(
            (cat) => cat.toLowerCase() === trimmedQuery.toLowerCase()
        );
    const isAlreadySelected = trimmedQuery
        ? selectedCategories.some(
              (cat) => cat.toLowerCase() === trimmedQuery.toLowerCase()
          )
        : false;

    useEffect(() => {
        if (!isOpen) return;

        const handlePointerDown = (event: MouseEvent | TouchEvent) => {
            const target = event.target as Node | null;
            if (!target || !rootRef.current?.contains(target)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                inputRef.current?.blur();
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("touchstart", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("touchstart", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    const handleAddCategory = (category: string) => {
        if (!canAddMore) return;
        const trimmedCategory = category.trim();
        if (!trimmedCategory) return;
        const isDuplicate = selectedCategories.some(
            (cat) => cat.toLowerCase() === trimmedCategory.toLowerCase()
        );
        if (isDuplicate) return;

        const next = [...selectedCategories, trimmedCategory];
        onCategoriesChange(next);
        setSearchQuery("");

        if (next.length >= maxCategories) {
            setIsOpen(false);
            inputRef.current?.blur();
            return;
        }

        setIsOpen(true);
        inputRef.current?.focus();
    };

    const handleRemoveCategory = (categoryToRemove: string) => {
        onCategoriesChange(
            selectedCategories.filter((cat) => cat !== categoryToRemove)
        );
    };

    const showDropdown = isOpen && canAddMore;

    return (
        <div ref={rootRef} className={cn("space-y-3", className)}>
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

            <div className="relative">
                <Input
                    ref={inputRef}
                    placeholder={
                        canAddMore
                            ? "Search categories..."
                            : `Max ${maxCategories} categories`
                    }
                    value={searchQuery}
                    disabled={!canAddMore}
                    autoComplete="off"
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (canAddMore) setIsOpen(true);
                    }}
                    onFocus={() => {
                        if (canAddMore) setIsOpen(true);
                    }}
                    onClick={() => {
                        if (canAddMore) setIsOpen(true);
                    }}
                    onKeyDown={(e) => {
                        if (
                            e.key === "Enter" &&
                            trimmedQuery &&
                            !isAlreadySelected &&
                            canAddMore
                        ) {
                            e.preventDefault();
                            handleAddCategory(trimmedQuery);
                        }
                    }}
                />

                {showDropdown && (
                    <div
                        className="absolute left-0 right-0 top-full z-50 mt-1 rounded-md border bg-popover p-2 text-popover-foreground shadow-md"
                        onMouseDown={(e) => {
                            // Keep input focus; avoid blur-driven close while clicking options
                            e.preventDefault();
                        }}
                    >
                        <div className="max-h-56 space-y-1 overflow-y-auto">
                            {isLoading && (
                                <div className="flex items-center justify-center gap-2 px-2 py-3 text-sm text-muted-foreground">
                                    <Loader2 className="size-4 animate-spin" />
                                    Loading categories...
                                </div>
                            )}

                            {!isLoading && isError && (
                                <p className="px-2 py-1.5 text-xs text-muted-foreground">
                                    Could not load categories. Type to add a
                                    custom one.
                                </p>
                            )}

                            {!isLoading &&
                                !isError &&
                                filteredCategories.length === 0 &&
                                !isCustomCategory && (
                                    <p className="px-2 py-1.5 text-xs text-muted-foreground">
                                        {query
                                            ? "No matching categories"
                                            : "No categories yet. Type to create one."}
                                    </p>
                                )}

                            {filteredCategories.map((category) => (
                                <Button
                                    key={category}
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => handleAddCategory(category)}
                                >
                                    {category}
                                </Button>
                            ))}

                            {isCustomCategory && !isAlreadySelected && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() =>
                                        handleAddCategory(trimmedQuery)
                                    }
                                >
                                    <Plus className="mr-2 size-3.5" />
                                    Add &quot;{trimmedQuery}&quot;
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
