import { GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courseShowcaseItems } from "@/features/landing/constants/showcase-data";

/**
 * LandingCourseShowcase - Static visual preview of course progress tracking
 * @returns LandingCourseShowcase component
 */
export const LandingCourseShowcase = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Visual mock */}
            <div className="relative">
                <div
                    className="absolute -inset-4 rounded-3xl bg-muted/40 blur-2xl opacity-60 pointer-events-none"
                    aria-hidden
                />
                <Card className="relative py-4 shadow-sm border-border/60">
                    <CardHeader className="px-4 sm:px-5 pb-3">
                        <CardTitle className="text-sm font-semibold flex items-center gap-2">
                            <div className="p-1.5 bg-muted rounded-lg">
                                <GraduationCap className="size-3.5 text-muted-foreground" />
                            </div>
                            In Progress Courses
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="px-4 sm:px-5 space-y-3">
                        {courseShowcaseItems.map((course) => {
                            const total =
                                course.lectureMinutes +
                                course.tutorialMinutes +
                                course.otherMinutes;
                            const lecturePct =
                                (course.lectureMinutes / total) * 100;
                            const tutorialPct =
                                (course.tutorialMinutes / total) * 100;
                            const otherPct =
                                (course.otherMinutes / total) * 100;

                            return (
                                <div
                                    key={course.name}
                                    className="group flex flex-col sm:flex-row items-stretch rounded-xl border border-border/50 hover:border-border hover:shadow-md hover:shadow-black/5 dark:hover:shadow-black/20 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden bg-card"
                                >
                                    <div className="flex-1 p-4 space-y-2.5">
                                        <h4 className="font-bold text-sm sm:text-base leading-tight line-clamp-2">
                                            {course.name}
                                        </h4>
                                        <p className="text-xs text-muted-foreground">
                                            {course.source}
                                        </p>
                                        <Badge
                                            variant="secondary"
                                            className="rounded-md text-[10px]"
                                        >
                                            {course.category}
                                        </Badge>
                                    </div>

                                    {/* Donut + legend — grayscale */}
                                    <div className="flex items-center gap-3 sm:gap-4 px-4 pb-4 sm:py-4 sm:pr-5 sm:border-l border-border/50">
                                        <div
                                            className="relative size-16 shrink-0 rounded-full"
                                            style={{
                                                background: `conic-gradient(
                                                    var(--foreground) 0% ${lecturePct}%,
                                                    color-mix(in oklch, var(--foreground) 55%, transparent) ${lecturePct}% ${lecturePct + tutorialPct}%,
                                                    color-mix(in oklch, var(--foreground) 25%, transparent) ${lecturePct + tutorialPct}% 100%
                                                )`,
                                            }}
                                            aria-hidden
                                        >
                                            <div className="absolute inset-[22%] rounded-full bg-card flex items-center justify-center">
                                                <span className="text-[9px] font-semibold text-muted-foreground">
                                                    Time
                                                </span>
                                            </div>
                                        </div>
                                        <div className="space-y-1 text-[10px] text-muted-foreground">
                                            <div className="flex items-center gap-1.5">
                                                <span className="size-1.5 rounded-full bg-foreground" />
                                                Lecture {Math.round(lecturePct)}
                                                %
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <span className="size-1.5 rounded-full bg-foreground/55" />
                                                Tutorial{" "}
                                                {Math.round(tutorialPct)}%
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <span className="size-1.5 rounded-full bg-foreground/25" />
                                                Other {Math.round(otherPct)}%
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>

            {/* Copy */}
            <div className="space-y-5">
                <Badge variant="outline" className="rounded-md">
                    Courses
                </Badge>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
                    See where your study time goes
                </h3>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
                    Organize courses from universities and platforms, record
                    lecture and tutorial sessions, and understand your learning
                    mix with clear time breakdowns.
                </p>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        In-progress and completed course views
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Session recordings with time analytics
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        Browse by institution and category
                    </li>
                </ul>
            </div>
        </div>
    );
};
