import type { KeyboardEvent } from "react";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { findUniversityLogo } from "@/features/courses/constants/university-logos";
import type { Course } from "@/features/courses/api/courses/models/model";
import { cn } from "@/lib/utils";

const MAX_VISIBLE_CATEGORIES = 3;

/**
 * CourseCardProps - Interface for CourseCard component props
 */
interface CourseCardProps {
    course: Course;
    onClick: (id: string) => void;
}

const formatCategory = (category: string) =>
    category.charAt(0).toUpperCase() + category.slice(1);

const getInitials = (value: string) =>
    value
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

/**
 * CourseCard - Presentational card for a single course in the library grid
 * @param props - The props for the CourseCard component
 * @param props.course - The course to display
 * @param props.onClick - Handler invoked with the course id when the card is activated
 * @returns CourseCard component
 */
export const CourseCard = ({ course, onClick }: CourseCardProps) => {
    const source = course.source?.trim() || "";
    const logo = findUniversityLogo(source);
    const categories = (course.categories || []).filter(
        (category) => category && category.trim() !== ""
    );
    const visibleCategories = categories.slice(0, MAX_VISIBLE_CATEGORIES);
    const hiddenCount = categories.length - visibleCategories.length;

    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick(course.id);
        }
    };

    return (
        <Card
            role="link"
            tabIndex={0}
            aria-label={course.name}
            onClick={() => onClick(course.id)}
            onKeyDown={handleKeyDown}
            className={cn(
                "group relative h-full gap-0 overflow-hidden py-0 cursor-pointer outline-none",
                "border-border/60 shadow-none transition-all duration-300",
                "hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30",
                "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            )}
        >
            <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar className="size-9 rounded-lg border border-border/60 bg-background">
                            {logo && (
                                <AvatarImage
                                    src={logo.url}
                                    alt={logo.name}
                                    className="object-contain p-1"
                                />
                            )}
                            <AvatarFallback className="rounded-lg bg-muted text-[11px] font-semibold text-muted-foreground">
                                {source ? (
                                    getInitials(source)
                                ) : (
                                    <GraduationCap className="size-4" />
                                )}
                            </AvatarFallback>
                        </Avatar>
                        {source && (
                            <span className="truncate text-sm font-medium text-muted-foreground">
                                {source}
                            </span>
                        )}
                    </div>
                    <span
                        className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full",
                            "text-muted-foreground transition-all duration-300",
                            "group-hover:bg-primary group-hover:text-primary-foreground"
                        )}
                    >
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                </div>

                <div className="space-y-1.5">
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight text-foreground">
                        {course.name}
                    </h3>
                    {course.description && (
                        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                            {course.description}
                        </p>
                    )}
                </div>

                {visibleCategories.length > 0 && (
                    <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
                        {visibleCategories.map((category, index) => (
                            <Badge
                                key={index}
                                variant="secondary"
                                className="rounded-md px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                            >
                                {formatCategory(category)}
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
                )}
            </div>
        </Card>
    );
};

/**
 * CourseCardSkeleton - Loading placeholder matching the CourseCard layout
 * @returns CourseCardSkeleton component
 */
export const CourseCardSkeleton = () => {
    return (
        <Card className="h-full gap-0 py-0 shadow-none border-border/60">
            <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center gap-2.5">
                    <Skeleton className="size-9 rounded-lg" />
                    <Skeleton className="h-4 w-24" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-4 w-11/12" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
                <div className="mt-auto flex gap-1.5 pt-1">
                    <Skeleton className="h-5 w-16 rounded-md" />
                    <Skeleton className="h-5 w-20 rounded-md" />
                </div>
            </div>
        </Card>
    );
};
