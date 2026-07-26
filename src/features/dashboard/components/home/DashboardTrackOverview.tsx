import { BookOpen, FileText, GraduationCap } from "lucide-react";
import { DomainTrackCard } from "./DomainTrackCard";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";

/**
 * DashboardTrackOverview - Primary Reading / Courses / Papers entry cards.
 */
export const DashboardTrackOverview = () => {
    return (
        <section className="space-y-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                    <h2 className="text-lg font-semibold tracking-tight">What you can track</h2>
                    <p className="text-sm text-muted-foreground">
                        Three focused trackers for books, courses, and research papers.
                    </p>
                </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
                <DomainTrackCard
                    eyebrow="Reading"
                    title="Track your reading"
                    description="Discover books, start a reading list, and log pages as you go."
                    highlights={[
                        "Browse the shared book library",
                        "Track pages read and completion",
                        "Keep private notes on your progress",
                    ]}
                    href={ROUTES_CONSTANTS.DASHBOARD().READING().HOME()}
                    ctaLabel="Open Reading"
                    icon={BookOpen}
                    patternClassName="bg-[radial-gradient(circle_at_top_right,_#000_1px,_transparent_1px)] [background-size:14px_14px]"
                />
                <DomainTrackCard
                    eyebrow="Courses"
                    title="Stay on top of courses"
                    description="Explore courses, enroll, and log study time toward completion."
                    highlights={[
                        "Find courses from the library",
                        "Log minutes spent studying",
                        "See in-progress and completed work",
                    ]}
                    href={ROUTES_CONSTANTS.DASHBOARD().COURSES().HOME()}
                    ctaLabel="Open Courses"
                    icon={GraduationCap}
                    patternClassName="bg-[linear-gradient(135deg,_#000_1px,_transparent_1px)] [background-size:12px_12px]"
                />
                <DomainTrackCard
                    eyebrow="Papers"
                    title="Deep-dive into papers"
                    description="Collect research papers, preview PDFs, and log time spent reading."
                    highlights={[
                        "Browse public and private papers",
                        "Preview PDFs before you dive in",
                        "Log minutes spent on each paper",
                    ]}
                    href={ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME()}
                    ctaLabel="Open Papers"
                    icon={FileText}
                    patternClassName="bg-[radial-gradient(circle_at_center,_#000_0.8px,_transparent_0.8px)] [background-size:10px_10px]"
                />
            </div>
        </section>
    );
};
