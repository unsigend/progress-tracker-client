import { Separator } from "@/components/ui/separator";
import { LandingReadingShowcase } from "@/features/landing/components/home/LandingReadingShowcase";
import { LandingCourseShowcase } from "@/features/landing/components/home/LandingCourseShowcase";
import { LandingPaperShowcase } from "@/features/landing/components/home/LandingPaperShowcase";

/**
 * LandingDomains - Visual product domain showcases for the landing page
 * @returns LandingDomains component
 */
export const LandingDomains = () => {
    return (
        <section id="domains" className="max-w-6xl mx-auto py-16 lg:py-24">
            <div className="text-center mb-14 lg:mb-20 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    What you can track
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    One place for books, courses, and papers
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Sign in to unlock full tracking. Here is a preview of how
                    each domain looks inside Progress Tracker.
                </p>
            </div>

            <div className="space-y-16 lg:space-y-24">
                <LandingReadingShowcase />
                <Separator className="opacity-60" />
                <LandingCourseShowcase />
                <Separator className="opacity-60" />
                <LandingPaperShowcase />
            </div>
        </section>
    );
};
