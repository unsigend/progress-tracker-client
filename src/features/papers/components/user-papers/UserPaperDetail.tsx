import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Loader2 } from "lucide-react";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import { BackButton } from "@/components/common/BackButton";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { useUserPaper } from "@/features/papers/api/user-papers/hooks/useUserPaper";
import { useDeleteUserPaper } from "@/features/papers/api/user-papers/hooks/useDeleteUserPaper";
import { useMarkUserPaperComplete } from "@/features/papers/api/user-papers/hooks/useMarkUserPaperComplete";
import { useUnmarkUserPaperComplete } from "@/features/papers/api/user-papers/hooks/useUnmarkUserPaperComplete";
import {
    formatAuthors,
    formatOptionalText,
    formatTimeSpent,
    hasDisplayValue,
} from "@/features/papers/lib/format";

/**
 * UserPaperDetailProps - Interface for UserPaperDetail component props
 */
interface UserPaperDetailProps {
    userPaperId: string;
}

/**
 * UserPaperDetail - Smart component for displaying tracked paper details
 * @param props - The props for the UserPaperDetail component
 * @returns UserPaperDetail component
 */
export const UserPaperDetail = ({ userPaperId }: UserPaperDetailProps) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const navigate = useNavigate();

    const { data: userPaper, isLoading } = useUserPaper(userPaperId);
    const { mutate: deleteUserPaper } = useDeleteUserPaper(userPaperId);
    const { markAsComplete } = useMarkUserPaperComplete();
    const { unmarkAsComplete } = useUnmarkUserPaperComplete();

    const handleDelete = () => {
        deleteUserPaper(undefined, {
            onSuccess: () => {
                toast.success("Paper removed from tracking");
                navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME());
            },
        });
        setShowDeleteDialog(false);
    };

    const handleSetAsComplete = async () => {
        await markAsComplete(userPaperId);
        toast.success("Paper marked as complete");
    };

    const handleUnsetAsComplete = async () => {
        await unmarkAsComplete(userPaperId);
        toast.success("Paper marked as in progress");
    };

    if (isLoading || !userPaper || !userPaper.paper) {
        return (
            <Card>
                <CardContent className="p-8 md:p-12">
                    <div className="mb-6">
                        <BackButton
                            onClick={() =>
                                navigate(
                                    ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME()
                                )
                            }
                        />
                    </div>
                    <div className="flex justify-center py-12">
                        <Loader2 className="size-8 animate-spin" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    const paper = userPaper.paper;
    const isCompleted = userPaper.status === "COMPLETED";

    return (
        <div className="w-full max-w-4xl space-y-6">
            <Card>
                <CardContent className="p-8 md:p-12">
                    <div className="mb-6 flex justify-between items-center">
                        <BackButton onClick={() => navigate(-1)} />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    Actions
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {!isCompleted && (
                                    <DropdownMenuItem
                                        onClick={handleSetAsComplete}
                                    >
                                        Mark as Complete
                                    </DropdownMenuItem>
                                )}
                                {isCompleted && (
                                    <DropdownMenuItem
                                        onClick={handleUnsetAsComplete}
                                    >
                                        Mark as In Progress
                                    </DropdownMenuItem>
                                )}
                                <DropdownMenuItem
                                    onClick={() =>
                                        navigate(
                                            ROUTES_CONSTANTS.DASHBOARD()
                                                .PAPERS()
                                                .RECORDINGS()
                                                .NEW() +
                                                `?userPaperId=${userPaperId}`
                                        )
                                    }
                                >
                                    Log Time
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => setShowDeleteDialog(true)}
                                >
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <Badge
                                variant={isCompleted ? "default" : "secondary"}
                                className="font-normal"
                            >
                                {isCompleted ? "Completed" : "In Progress"}
                            </Badge>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight tracking-tight">
                                {paper.title}
                            </h1>
                            <p className="text-base sm:text-lg text-muted-foreground">
                                {formatAuthors(paper.authors)}
                                <span className="mx-2">·</span>
                                {paper.year}
                            </p>
                            {paper.categories.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                    {paper.categories.map((category) => (
                                        <Badge
                                            key={category}
                                            variant="outline"
                                            className="font-normal"
                                        >
                                            {category}
                                        </Badge>
                                    ))}
                                </div>
                            )}
                            {hasDisplayValue(paper.abstract) ? (
                                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 pt-1">
                                    {formatOptionalText(paper.abstract)}
                                </p>
                            ) : null}
                        </div>

                        <Separator />

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                    Time Spent
                                </p>
                                <p className="text-2xl font-bold text-foreground">
                                    {formatTimeSpent(userPaper.totalMinutes)}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                    Status
                                </p>
                                <p className="text-2xl font-bold text-foreground">
                                    {isCompleted ? "Completed" : "In Progress"}
                                </p>
                            </div>
                        </div>

                        <div className="pt-2">
                            <Button
                                variant="outline"
                                onClick={() =>
                                    navigate(
                                        ROUTES_CONSTANTS.DASHBOARD()
                                            .PAPERS()
                                            .LIST()
                                            .DETAIL(paper.id)
                                    )
                                }
                            >
                                View in Library
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <DeleteDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
                title="Remove Tracking"
                description="Are you sure you want to stop tracking this paper? Your logged time will be removed."
                onConfirm={handleDelete}
            />
        </div>
    );
};
