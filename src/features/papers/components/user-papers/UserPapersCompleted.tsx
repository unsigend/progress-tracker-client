import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { useUserPapers } from "@/features/papers/api/user-papers/hooks/useUserPapers";
import { formatAuthors, formatTimeSpent } from "@/features/papers/lib/format";

/**
 * UserPapersCompleted - Smart component for completed papers
 * @returns UserPapersCompleted component
 */
export const UserPapersCompleted = () => {
    const navigate = useNavigate();

    const { data, isLoading } = useUserPapers({
        field: "status",
        value: "COMPLETED",
        sort: "completedDate",
        order: PAPER_CONSTANTS.USER_PAPER.DEFAULT_ORDER,
        page: PAPER_CONSTANTS.USER_PAPER.DEFAULT_PAGE,
        limit: PAPER_CONSTANTS.USER_PAPER.DEFAULT_LIMIT,
    });

    const completedPapers =
        data?.userPapers.filter((up) => up.paper !== null) || [];

    return (
        <Card className="min-h-[200px]">
            <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">
                    Completed Papers
                </CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="min-h-[150px] flex items-center justify-center">
                        <Loader2 className="size-8 animate-spin text-muted-foreground" />
                    </div>
                ) : completedPapers.length > 0 ? (
                    <div className="space-y-3">
                        {completedPapers.map((userPaper) => {
                            const paper = userPaper.paper!;
                            return (
                                <div
                                    key={userPaper.id}
                                    className="cursor-pointer rounded-xl border border-border/50 hover:border-border hover:bg-muted/30 transition-all duration-200 p-4 sm:p-5"
                                    onClick={() =>
                                        navigate(
                                            ROUTES_CONSTANTS.DASHBOARD()
                                                .PAPERS()
                                                .USER_PAPERS()
                                                .DETAIL(userPaper.id)
                                        )
                                    }
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                        <div className="min-w-0 space-y-2">
                                            <h3 className="font-semibold text-foreground text-base leading-snug line-clamp-2">
                                                {paper.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                {formatAuthors(paper.authors)}
                                                <span className="mx-1.5">
                                                    ·
                                                </span>
                                                {paper.year}
                                            </p>
                                            {paper.categories.length > 0 && (
                                                <div className="flex flex-wrap gap-1.5">
                                                    {paper.categories.map(
                                                        (category) => (
                                                            <Badge
                                                                key={category}
                                                                variant="secondary"
                                                                className="text-xs font-normal"
                                                            >
                                                                {category}
                                                            </Badge>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                                            <Badge className="font-normal">
                                                Completed
                                            </Badge>
                                            <p className="text-sm font-medium text-foreground">
                                                {formatTimeSpent(
                                                    userPaper.totalMinutes
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="flex items-center justify-center min-h-[150px]">
                        <div className="text-center text-muted-foreground">
                            <p className="text-lg">No completed papers yet</p>
                            <p className="text-sm">
                                Finished papers will show up here
                            </p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
