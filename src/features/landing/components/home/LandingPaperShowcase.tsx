import { Clock, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { paperShowcaseItems } from "@/features/landing/constants/showcase-data";

/**
 * formatMinutes - Format minutes into a compact display string
 * @param minutes - Total minutes spent
 * @returns Formatted duration string
 */
const formatMinutes = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
};

/**
 * LandingPaperShowcase - Static visual preview of paper time tracking
 * @returns LandingPaperShowcase component
 */
export const LandingPaperShowcase = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Copy */}
            <div className="space-y-5 order-2 lg:order-1">
                <Badge variant="outline" className="rounded-md">
                    Papers
                </Badge>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                    Build a library of technical papers
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
                    Curate research and technical papers in a personal library,
                    and track time spent reading each one — focused on deep work,
                    not page counts.
                </p>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Library with author, year, and category
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Time-spent tracking per paper
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Unified dashboard with books and courses
                    </li>
                </ul>
            </div>

            {/* Visual mock */}
            <div className="order-1 lg:order-2 relative">
                <div
                    className="absolute -inset-4 rounded-3xl bg-muted/40 blur-2xl opacity-60 pointer-events-none"
                    aria-hidden
                />
                <Card className="relative py-4 shadow-sm border-border/60 overflow-hidden">
                    <div
                        className="absolute top-6 right-6 opacity-[0.04] dark:opacity-[0.06] pointer-events-none"
                        aria-hidden
                    >
                        <FileText className="size-28 text-foreground" />
                    </div>
                    <CardHeader className="px-4 sm:px-5 pb-3 relative">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                            <div className="p-1.5 bg-muted rounded-lg">
                                <FileText className="size-3.5 text-muted-foreground" />
                            </div>
                            Paper Library
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4 sm:px-5 space-y-3 relative">
                        {paperShowcaseItems.map((paper) => (
                            <div
                                key={paper.title}
                                className="flex items-start gap-3 p-3 rounded-xl border border-border/50 hover:bg-muted/40 transition-colors duration-200"
                            >
                                <div className="shrink-0 size-10 rounded-lg bg-primary flex items-center justify-center">
                                    <FileText className="size-4 text-primary-foreground" />
                                </div>
                                <div className="flex-1 min-w-0 space-y-2">
                                    <div className="space-y-1">
                                        <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2">
                                            {paper.title}
                                        </p>
                                        <p className="text-[10px] text-muted-foreground truncate">
                                            {paper.author}
                                        </p>
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                            <span className="text-[10px] text-muted-foreground">
                                                {paper.year}
                                            </span>
                                            <span className="text-[10px] text-muted-foreground">
                                                ·
                                            </span>
                                            <Badge
                                                variant="secondary"
                                                className="rounded-md text-[10px] px-1.5 py-0 h-5 font-normal"
                                            >
                                                {paper.category}
                                            </Badge>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground pt-0.5">
                                        <Clock className="size-3 shrink-0" />
                                        <span>
                                            Time spent{" "}
                                            <span className="font-medium text-foreground">
                                                {formatMinutes(
                                                    paper.minutesSpent
                                                )}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
