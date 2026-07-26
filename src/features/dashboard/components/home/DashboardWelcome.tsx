import { useMe } from "@/entities/users/hooks/useMe";

/**
 * DashboardWelcome - Greeting header for the tracking dashboard home.
 */
export const DashboardWelcome = () => {
    const { data: user } = useMe();
    const displayName = user?.username?.trim() || "there";

    return (
        <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-background via-background to-muted/40 px-6 py-8 sm:px-8 sm:py-10">
            <div
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-foreground/[0.03]"
                aria-hidden
            />
            <div
                className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-foreground/[0.025]"
                aria-hidden
            />
            <div className="relative max-w-2xl space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Tracking dashboard
                </p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    Welcome back, {displayName}
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Keep track of reading, courses, and research papers in one place.
                    Jump into a library below, or open a tracker you already started.
                </p>
            </div>
        </section>
    );
};
