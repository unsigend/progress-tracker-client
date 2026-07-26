const steps = [
    {
        step: "01",
        title: "Pick a tracker",
        description:
            "Choose Reading, Courses, or Papers depending on what you want to make progress on.",
    },
    {
        step: "02",
        title: "Add or browse items",
        description:
            "Pull from the shared library, or create private items when you need something personal.",
    },
    {
        step: "03",
        title: "Log progress",
        description:
            "Record pages for books and minutes for courses and papers. Mark items complete when you finish.",
    },
] as const;

/**
 * DashboardHowItWorks - Short orientation for how ProgressTracker works.
 */
export const DashboardHowItWorks = () => {
    return (
        <section className="rounded-2xl border bg-muted/20 px-5 py-6 sm:px-7 sm:py-8">
            <div className="mb-6 space-y-1">
                <h2 className="text-lg font-semibold tracking-tight">How it works</h2>
                <p className="text-sm text-muted-foreground">
                    A simple loop for every tracker: choose, collect, and log.
                </p>
            </div>
            <ol className="grid gap-6 md:grid-cols-3">
                {steps.map((item) => (
                    <li key={item.step} className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            {item.step}
                        </p>
                        <h3 className="text-base font-medium tracking-tight">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
};
