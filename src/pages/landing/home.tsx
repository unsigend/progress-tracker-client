import { LandingHero } from "@/features/landing/components/home/LandingHero";
import { LandingDomains } from "@/features/landing/components/home/LandingDomains";
import { LandingFeatures } from "@/features/landing/components/home/LandingFeatures";
import { LandingBuildWith } from "@/features/landing/components/home/LandingBuildWith";
import { LandingCTA } from "@/features/landing/components/home/LandingCTA";

/**
 * LandingHomePage - The page for the home page
 * @returns LandingHomePage component
 */
export const LandingHomePage = () => {
    return (
        <section className="px-4 py-7 lg:py-3">
            {/* Hero Section */}
            <LandingHero />
            {/* Domain visual showcases */}
            <LandingDomains />
            {/* Features Section */}
            <LandingFeatures />
            {/* Build With Section */}
            <LandingBuildWith />
            {/* Closing CTA */}
            <LandingCTA />
        </section>
    );
};
