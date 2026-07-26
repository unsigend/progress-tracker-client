import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { useUserPapers } from "@/features/papers/api/user-papers/hooks/useUserPapers";
import { useAddMinutes } from "@/features/papers/api/user-papers/hooks/useAddMinutes";
import { formatAuthors } from "@/features/papers/lib/format";

/**
 * AddMinutesForm - Form for logging time spent on a paper (minutes only, no date)
 * @returns AddMinutesForm component
 */
export const AddMinutesForm = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialUserPaperId = searchParams.get("userPaperId") || "";

    const [selectedUserPaperId, setSelectedUserPaperId] =
        useState(initialUserPaperId);
    const [minutes, setMinutes] = useState<string>("");

    const { data: userPapers, isLoading } = useUserPapers({
        field: "status",
        value: "IN_PROGRESS",
        sort: PAPER_CONSTANTS.USER_PAPER.DEFAULT_SORT,
        order: PAPER_CONSTANTS.USER_PAPER.DEFAULT_ORDER,
        page: PAPER_CONSTANTS.USER_PAPER.DEFAULT_PAGE,
        limit: PAPER_CONSTANTS.USER_PAPER.MAXIMUM_TRACKED_PAPERS,
    });

    const { mutate: addMinutes, isPending } = useAddMinutes(
        selectedUserPaperId
    );

    const inProgressPapers =
        userPapers?.userPapers.filter((up) => up.paper !== null) || [];

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!selectedUserPaperId) {
            toast.error("Select a paper to log time against");
            return;
        }

        const parsedMinutes = Number(minutes);
        if (!parsedMinutes || Number.isNaN(parsedMinutes) || parsedMinutes <= 0) {
            toast.error("Enter a valid number of minutes");
            return;
        }

        addMinutes(parsedMinutes, {
            onSuccess: () => {
                toast.success("Time logged successfully");
                navigate(
                    ROUTES_CONSTANTS.DASHBOARD()
                        .PAPERS()
                        .USER_PAPERS()
                        .DETAIL(selectedUserPaperId)
                );
            },
        });
    };

    return (
        // Center in the dashboard content area (viewport minus header + main padding),
        // not the full screen — min-h-screen sits below the header and looks off-center.
        <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center">
            <div className="w-full max-w-xl">
                <Card>
                    <CardHeader>
                        <div className="mb-4">
                            <BackButton onClick={() => navigate(-1)} />
                        </div>
                        <CardTitle className="text-2xl font-semibold">
                            Log Time
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                            Add minutes spent reading a paper.
                        </p>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="flex justify-center py-12">
                                <Loader2 className="size-6 animate-spin" />
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label>Paper</Label>
                                    <Select
                                        value={selectedUserPaperId}
                                        onValueChange={setSelectedUserPaperId}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select an in-progress paper" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {inProgressPapers.map(
                                                (userPaper) => (
                                                    <SelectItem
                                                        key={userPaper.id}
                                                        value={userPaper.id}
                                                    >
                                                        {userPaper.paper?.title}
                                                        {" — "}
                                                        {formatAuthors(
                                                            userPaper.paper
                                                                ?.authors || []
                                                        )}
                                                    </SelectItem>
                                                )
                                            )}
                                        </SelectContent>
                                    </Select>
                                    {inProgressPapers.length === 0 && (
                                        <p className="text-xs text-muted-foreground">
                                            No in-progress papers. Track a paper
                                            from the library first.
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="minutes">Minutes</Label>
                                    <Input
                                        id="minutes"
                                        type="number"
                                        min={1}
                                        value={minutes}
                                        onChange={(e) =>
                                            setMinutes(e.target.value)
                                        }
                                        placeholder="e.g. 45"
                                        required
                                    />
                                </div>

                                <div className="flex justify-end gap-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={
                                            isPending ||
                                            inProgressPapers.length === 0
                                        }
                                    >
                                        {isPending && (
                                            <Loader2 className="size-4 mr-2 animate-spin" />
                                        )}
                                        Log Time
                                    </Button>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
