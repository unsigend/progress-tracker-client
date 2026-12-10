import type { KeyboardEvent } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Paper } from "@/features/papers/api/papers/models/model";
import { formatAuthors, hasDisplayValue } from "@/features/papers/lib/format";
import { cn } from "@/lib/utils";

const MAX_VISIBLE_CATEGORIES = 4;

/**
 * PaperRowProps - Interface for PaperRow component props
 */
interface PaperRowProps {
    paper: Paper;
    onClick: (id: string) => void;
}

/**
 * PaperRow - Presentational row for a single paper in the library list
 * @param props - The props for the PaperRow component
 * @param props.paper - The paper to display
 * @param props.onClick - Handler invoked with the paper id when the row is activated
 * @returns PaperRow component
 */
export const PaperRow = ({ paper, onClick }: PaperRowProps) => {
    const categories = paper.categories.filter(Boolean);
    const visibleCategories = categories.slice(0, MAX_VISIBLE_CATEGORIES);
    const hiddenCount = categories.length - visibleCategories.length;

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick(paper.id);
        }
    };

    return (
        <div
            role="link"
            tabIndex={0}
            aria-label={paper.title}
            onClick={() => onClick(paper.id)}
            onKeyDown={handleKeyDown}
            className={cn(
                "group relative cursor-pointer px-5 py-5 outline-none transition-colors duration-200 sm:px-6",
                "hover:bg-muted/40 focus-visible:bg-muted/40",
            )}
        >
            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground sm:text-base">
                        {paper.title}
                    </h3>
                    <span
                        className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-all duration-300",
                            "group-hover:bg-primary group-hover:text-primary-foreground",
                        )}
                    >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted-foreground">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                        <Users className="size-3.5 shrink-0" />
                        <span className="truncate">
                            {formatAuthors(paper.authors)}
                        </span>
                    </span>
                </div>

                {hasDisplayValue(paper.abstract) && (
                    <p className="mt-2.5 line-clamp-2 max-w-4xl text-sm leading-relaxed text-muted-foreground/90">
                        {paper.abstract}
                    </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <Badge
                        variant="outline"
                        className="rounded-md px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground"
                    >
                        {paper.year}
                    </Badge>
                    {visibleCategories.map((category) => (
                        <Badge
                            key={category}
                            variant="secondary"
                            className="rounded-md px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                            {category.charAt(0).toUpperCase() +
                                category.slice(1)}
                        </Badge>
                    ))}
                    {hiddenCount > 0 && (
                        <Badge
                            variant="outline"
                            className="rounded-md px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                        >
                            +{hiddenCount}
                        </Badge>
                    )}
                </div>
            </div>
        </div>
    );
};

/**
 * PaperRowSkeleton - Loading placeholder matching the PaperRow layout
 * @returns PaperRowSkeleton component
 */
export const PaperRowSkeleton = () => {
    return (
        <div className="px-6 py-5">
            <div className="flex-1 space-y-2.5">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-5/6" />
                <div className="flex gap-1.5 pt-1">
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-5 w-20 rounded-md" />
                </div>
            </div>
        </div>
    );
};
