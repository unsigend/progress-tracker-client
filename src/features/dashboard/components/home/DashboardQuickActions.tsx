import { Link } from "react-router";
import {
    BookMarked,
    BookOpen,
    FileText,
    GraduationCap,
    Library,
    Timer,
} from "lucide-react";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { cn } from "@/lib/utils";

const actions = [
    {
        label: "Browse books",
        description: "Find something new to read",
        href: ROUTES_CONSTANTS.DASHBOARD().READING().BOOKS().LIST(),
        icon: Library,
    },
    {
        label: "My reading",
        description: "Continue tracked books",
        href: ROUTES_CONSTANTS.DASHBOARD().READING().HOME(),
        icon: BookOpen,
    },
    {
        label: "Browse courses",
        description: "Explore the course library",
        href: ROUTES_CONSTANTS.DASHBOARD().COURSES().LIST().HOME(),
        icon: GraduationCap,
    },
    {
        label: "My courses",
        description: "Resume in-progress courses",
        href: ROUTES_CONSTANTS.DASHBOARD().COURSES().HOME(),
        icon: Timer,
    },
    {
        label: "Browse papers",
        description: "Discover research papers",
        href: ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().HOME(),
        icon: FileText,
    },
    {
        label: "My papers",
        description: "Track reading time on papers",
        href: ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME(),
        icon: BookMarked,
    },
] as const;

/**
 * DashboardQuickActions - Shortcut grid into reading, courses, and papers trackers.
 */
export const DashboardQuickActions = () => {
    return (
        <section className="space-y-4">
            <div className="space-y-1">
                <h2 className="text-lg font-semibold tracking-tight">Quick actions</h2>
                <p className="text-sm text-muted-foreground">
                    Jump straight into browse or continue modes for each tracker.
                </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                        <Link
                            key={action.label}
                            to={action.href}
                            className={cn(
                                "group flex items-start gap-3 rounded-xl border bg-card p-4 shadow-lg",
                                "transition-all duration-200",
                                "hover:scale-[1.02] hover:shadow-xl hover:bg-muted/20"
                            )}
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-muted/40">
                                <Icon className="h-4 w-4 text-foreground" />
                            </div>
                            <div className="min-w-0 space-y-0.5">
                                <p className="text-sm font-medium tracking-tight">
                                    {action.label}
                                </p>
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    {action.description}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
};
