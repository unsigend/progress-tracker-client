import { DashboardWelcome } from "@/features/dashboard/components/home/DashboardWelcome";
import { DashboardTrackOverview } from "@/features/dashboard/components/home/DashboardTrackOverview";
import { DashboardQuickActions } from "@/features/dashboard/components/home/DashboardQuickActions";
import { DashboardHowItWorks } from "@/features/dashboard/components/home/DashboardHowItWorks";

/**
 * DashboardHomePage - Main tracking dashboard home with Reading, Courses, and Papers entry points.
 * @returns DashboardHomePage component
 */
export const DashboardHomePage = () => {
    return (
        <div className="mx-auto w-full max-w-6xl space-y-8 px-1 pb-10 sm:px-0">
            <DashboardWelcome />
            <DashboardTrackOverview />
            <DashboardQuickActions />
            <DashboardHowItWorks />
        </div>
    );
};
