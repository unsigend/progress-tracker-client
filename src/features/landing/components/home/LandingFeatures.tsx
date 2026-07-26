import { webFeatures } from "@/features/landing/constants/web-features";
import { LandingFeatureCard } from "@/features/landing/components/home/LandingFeatureCard";

/**
 * LandingFeatures - Component for displaying the features section
 * @returns LandingFeatures component
 */
export const LandingFeatures = () => {
    return (
        <section id="features" className="max-w-6xl mx-auto py-16 lg:py-20">
            <div className="text-center mb-12 lg:text-left space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Capabilities
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                    Everything you need to track progress
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto lg:mx-0 leading-relaxed">
                    Powerful features to monitor and analyze daily progress
                    across books, courses, and papers — with a clean, focused
                    workflow.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {webFeatures.map((feature) => (
                    <LandingFeatureCard
                        key={feature.title}
                        icon={feature.icon}
                        title={feature.title}
                        paragraph={feature.paragraph}
                    />
                ))}
            </div>
        </section>
    );
};
