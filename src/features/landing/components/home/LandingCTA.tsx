import { ArrowRight, Github } from "lucide-react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { APP_CONSTANTS } from "@/constants/app.constant";

/**
 * LandingCTA - Closing call-to-action section for the landing page
 * @returns LandingCTA component
 */
export const LandingCTA = () => {
    const navigate = useNavigate();

    return (
        <section className="max-w-6xl mx-auto py-12 lg:py-16">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-foreground text-background px-6 py-12 sm:px-12 sm:py-16 text-center">
                {/* Subtle atmosphere */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 20% 20%, currentColor 0%, transparent 45%), radial-gradient(circle at 80% 80%, currentColor 0%, transparent 40%)",
                    }}
                    aria-hidden
                />
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
                        backgroundSize: "48px 48px",
                    }}
                    aria-hidden
                />

                <div className="relative space-y-6 max-w-2xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                        Start tracking your progress
                    </h2>
                    <p className="text-base sm:text-lg text-background/70 leading-relaxed">
                        Create a free account to unlock reading, course, and
                        paper tracking — with analytics built in.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                        <Button
                            variant="secondary"
                            className="cursor-pointer bg-background text-foreground hover:bg-background/90"
                            onClick={() =>
                                navigate(ROUTES_CONSTANTS.AUTH().REGISTER())
                            }
                        >
                            <ArrowRight className="size-4 mr-2" />
                            Create account
                        </Button>
                        <a
                            href={APP_CONSTANTS.APP_GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button
                                variant="outline"
                                className="w-full sm:w-auto cursor-pointer border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background"
                            >
                                <Github className="size-4 mr-2" />
                                View on GitHub
                            </Button>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};
