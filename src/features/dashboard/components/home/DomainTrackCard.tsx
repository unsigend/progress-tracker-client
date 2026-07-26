import { Link } from "react-router";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type DomainTrackCardProps = {
    title: string;
    eyebrow: string;
    description: string;
    highlights: string[];
    href: string;
    ctaLabel: string;
    icon: LucideIcon;
    patternClassName?: string;
};

/**
 * DomainTrackCard - Shared promo card for Reading, Courses, and Papers on the dashboard home.
 */
export const DomainTrackCard = ({
    title,
    eyebrow,
    description,
    highlights,
    href,
    ctaLabel,
    icon: Icon,
    patternClassName,
}: DomainTrackCardProps) => {
    return (
        <Link
            to={href}
            className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
            <Card
                className={cn(
                    "relative h-full overflow-hidden border-border/80 bg-card shadow-lg",
                    "transition-all duration-200",
                    "group-hover:scale-[1.02] group-hover:shadow-xl"
                )}
            >
                <div
                    className={cn(
                        "pointer-events-none absolute inset-0 opacity-[0.035]",
                        patternClassName
                    )}
                    aria-hidden
                />
                <CardHeader className="relative gap-5 pb-3">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border bg-muted/40">
                            <Icon className="h-5 w-5 text-foreground" />
                        </div>
                        <span className="rounded-md border bg-background/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            {eyebrow}
                        </span>
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-xl font-semibold tracking-tight">
                            {title}
                        </CardTitle>
                        <CardDescription className="text-sm leading-relaxed">
                            {description}
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="relative flex-1 pt-0">
                    <ul className="space-y-2.5 border-t border-border/70 pt-4">
                        {highlights.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-muted-foreground"
                            >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                                <span className="leading-relaxed">{item}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter className="relative pt-1">
                    <div className="flex w-full items-center justify-between rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background">
                        <span>{ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                </CardFooter>
            </Card>
        </Link>
    );
};
