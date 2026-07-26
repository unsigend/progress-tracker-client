import { PrivatePapersCard } from "@/features/papers/components/papers/PrivatePapersCard";
import { UserPapersCompleted } from "@/features/papers/components/user-papers/UserPapersCompleted";
import { UserPapersInProgress } from "@/features/papers/components/user-papers/UserPapersInProgress";
import { QuickActionsCard } from "@/components/common/QuickActionsCard";
import { Plus, Library } from "lucide-react";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";

/**
 * PapersHomePage - The page for the papers home
 * @returns PapersHomePage component
 */
export const PapersHomePage = () => {
    return (
        <div className="mx-auto max-w-screen-2xl p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 auto-rows-min">
                {/* Quick Actions — 1/3 */}
                <div className="col-span-12 lg:col-span-4 flex items-start justify-center lg:justify-start">
                    <div className="w-full h-[350px]">
                        <QuickActionsCard
                            primaryActionUrl={ROUTES_CONSTANTS.DASHBOARD()
                                .PAPERS()
                                .RECORDINGS()
                                .NEW()}
                            primaryActionLabel="Log Time"
                            primaryActionIcon={Plus}
                            secondaryActionUrl={ROUTES_CONSTANTS.DASHBOARD()
                                .PAPERS()
                                .LIST()
                                .HOME()}
                            secondaryActionLabel="Browse Library"
                            secondaryActionIcon={Library}
                        />
                    </div>
                </div>

                {/* Private Papers — 2/3 */}
                <div className="col-span-12 lg:col-span-8 flex items-start">
                    <div className="w-full h-auto lg:h-[350px]">
                        <PrivatePapersCard />
                    </div>
                </div>

                <div className="col-span-12">
                    <UserPapersInProgress />
                </div>

                <div className="col-span-12">
                    <UserPapersCompleted />
                </div>
            </div>
        </div>
    );
};
