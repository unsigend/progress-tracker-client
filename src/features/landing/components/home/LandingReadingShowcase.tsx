import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    readingShowcaseBooks,
    readingShowcaseStats,
    weeklyBarHeights,
    weeklyBarLabels,
} from "@/features/landing/constants/showcase-data";

/**
 * ShowcaseBookPlaceholder - Minimal hardcover-style book placeholder for landing previews
 */
const ShowcaseBookPlaceholder = () => {
    return (
        <div
            className="relative w-10 h-14 shrink-0 rounded-[3px] bg-muted border border-border/80 shadow-sm overflow-hidden"
            aria-hidden
        >
            {/* Spine */}
            <div className="absolute inset-y-0 left-0 w-[3px] bg-foreground/15" />
            <div className="absolute inset-y-0 left-[3px] w-px bg-background/60" />
            {/* Page edge on the right */}
            <div className="absolute inset-y-[3px] right-0 w-[3px] bg-background border-l border-border/60" />
            {/* Cover lines — abstract title block */}
            <div className="absolute inset-0 flex flex-col justify-center gap-1 pl-2.5 pr-2">
                <div className="h-1 w-[70%] rounded-full bg-foreground/20" />
                <div className="h-1 w-[45%] rounded-full bg-foreground/12" />
                <div className="mt-1.5 h-px w-full bg-foreground/8" />
                <div className="h-1 w-[55%] rounded-full bg-foreground/10" />
            </div>
        </div>
    );
};

/**
 * LandingReadingShowcase - Static visual preview of reading progress tracking
 * @returns LandingReadingShowcase component
 */
export const LandingReadingShowcase = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Copy */}
            <div className="space-y-5 order-2 lg:order-1">
                <Badge variant="outline" className="rounded-md">
                    Reading
                </Badge>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                    Track every page you turn
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
                    Log daily reading sessions, watch weekly trends, and keep
                    your in-progress books visible with clear page-level
                    progress — all in one place after you sign in.
                </p>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Daily pages and time summaries
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Weekly reading analysis
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Personal book library with cover progress
                    </li>
                </ul>
            </div>

            {/* Visual mock */}
            <div className="order-1 lg:order-2 relative">
                <div
                    className="absolute -inset-4 rounded-3xl bg-muted/40 blur-2xl opacity-60 pointer-events-none"
                    aria-hidden
                />
                <div className="relative grid grid-cols-5 gap-3">
                    {/* Daily summary */}
                    <Card className="col-span-2 py-4 shadow-sm border-border/60">
                        <CardHeader className="px-4 pb-2">
                            <CardTitle className="text-sm font-semibold flex items-center gap-2">
                                <div className="p-1 bg-muted rounded-md">
                                    <BookOpen className="size-3.5 text-muted-foreground" />
                                </div>
                                Daily Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4 space-y-4">
                            <div>
                                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
                                    Pages Read
                                </p>
                                <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-2xl font-bold">
                                        {readingShowcaseStats.pagesRead}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        pages
                                    </span>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wide">
                                    Time Spent
                                </p>
                                <div className="flex items-baseline gap-1 mt-1">
                                    <span className="text-2xl font-bold">
                                        {readingShowcaseStats.minutesSpent}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        min
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Weekly bars */}
                    <Card className="col-span-3 py-4 shadow-sm border-border/60">
                        <CardHeader className="px-4 pb-2">
                            <CardTitle className="text-sm font-semibold">
                                Weekly Analysis
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4">
                            <div className="flex items-end justify-between gap-1.5 h-28">
                                {weeklyBarHeights.map((height, index) => (
                                    <div
                                        key={weeklyBarLabels[index]}
                                        className="flex-1 flex flex-col items-center gap-1.5 group"
                                    >
                                        <div className="w-full flex items-end h-20">
                                            <div
                                                className="w-full rounded-sm bg-foreground/85 group-hover:bg-foreground transition-all duration-300 origin-bottom"
                                                style={{ height: `${height}%` }}
                                            />
                                        </div>
                                        <span className="text-[9px] text-muted-foreground">
                                            {weeklyBarLabels[index]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* In-progress books */}
                    <Card className="col-span-5 py-4 shadow-sm border-border/60">
                        <CardHeader className="px-4 pb-2">
                            <CardTitle className="text-sm font-semibold">
                                In Progress Reading
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4 space-y-3">
                            {readingShowcaseBooks.map((book) => {
                                const pct = Math.round(
                                    (book.currentPage / book.totalPages) * 100
                                );
                                return (
                                    <div
                                        key={book.title}
                                        className="flex items-center gap-3 p-2.5 rounded-lg border border-border/50 hover:bg-muted/40 transition-colors duration-200"
                                    >
                                        <ShowcaseBookPlaceholder />
                                        <div className="flex-1 min-w-0 space-y-1.5">
                                            <div>
                                                <p className="text-xs font-semibold truncate">
                                                    {book.title}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground truncate">
                                                    by {book.author}
                                                </p>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="flex justify-between text-[10px]">
                                                    <span className="text-muted-foreground">
                                                        {book.currentPage} /{" "}
                                                        {book.totalPages} pages
                                                    </span>
                                                    <span className="font-medium">
                                                        {pct}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                                                    <div
                                                        className="bg-primary h-1.5 rounded-full transition-all duration-500"
                                                        style={{
                                                            width: `${pct}%`,
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};
