import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { BookOpen, CalendarDays, GitMerge } from "lucide-react";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import { SmartPagination } from "@/components/common/SmartPagination";
import { useReadingRecordings } from "@/features/reading/api/recordings/hooks/useRecordings";
import { useDeleteReadingRecordings } from "@/features/reading/api/recordings/hooks/useDeleteRecordings";
import { TextUtils } from "@/lib/utils/text";
import { DatesUtils } from "@/lib/utils/dates";
import { READING_CONSTANTS } from "@/constants/reading.constant";

const SKELETON_ROWS = 4;

/**
 * RecordingListProps - Interface for RecordingList component props
 */
interface RecordingListProps {
    userBookId: string;
}

/**
 * RecordingList - Smart component for displaying reading recordings
 * Handles its own data fetching and auto merge action
 * @param props - The props for the RecordingList component
 * @param props.userBookId - The user book ID to fetch recordings for
 * @returns RecordingList component
 */
export const RecordingList = ({ userBookId }: RecordingListProps) => {
    const [showAutoMergeDialog, setShowAutoMergeDialog] = useState(false);
    const [currentPage, setCurrentPage] = useState(
        READING_CONSTANTS.RECORDINGS.DEFAULT_PAGE,
    );

    const query = {
        page: currentPage,
        limit: READING_CONSTANTS.RECORDINGS.DEFAULT_LIMIT,
        sort: READING_CONSTANTS.RECORDINGS.DEFAULT_SORT,
        order: READING_CONSTANTS.RECORDINGS.DEFAULT_ORDER,
    };

    const { data: recordingsData, isLoading } = useReadingRecordings(
        userBookId,
        query,
    );
    const { mutate: deleteRecordings } = useDeleteReadingRecordings(userBookId);

    const recordings = recordingsData?.recordings ?? [];

    const [totalPages, setTotalPages] = useState(0);
    useEffect(() => {
        const totalCount = recordingsData?.totalCount;
        if (totalCount !== undefined) {
            setTotalPages(
                Math.ceil(
                    totalCount / READING_CONSTANTS.RECORDINGS.DEFAULT_LIMIT,
                ),
            );
        }
    }, [recordingsData?.totalCount]);

    const handleAutoMerge = () => {
        deleteRecordings(undefined, {
            onSuccess: () => {
                toast.success("Auto-merged recordings");
                setCurrentPage(READING_CONSTANTS.RECORDINGS.DEFAULT_PAGE);
            },
        });
        setShowAutoMergeDialog(false);
    };

    return (
        <Card className="mb-8 gap-0 overflow-hidden py-0">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 px-6 py-3">
                <div className="flex items-center gap-2.5">
                    <CalendarDays className="size-4 text-muted-foreground" />
                    <h2 className="text-base font-semibold tracking-tight text-foreground">
                        Reading Recordings
                    </h2>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAutoMergeDialog(true)}
                >
                    <GitMerge />
                    Auto Merge
                </Button>
            </div>

            {isLoading ? (
                <div className="space-y-3 p-6">
                    {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
                        <Skeleton key={index} className="h-8 w-full" />
                    ))}
                </div>
            ) : recordings.length === 0 ? (
                <Empty className="py-16">
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <BookOpen />
                        </EmptyMedia>
                        <EmptyTitle>No recordings yet</EmptyTitle>
                        <EmptyDescription>
                            Start reading to see your progress here.
                        </EmptyDescription>
                    </EmptyHeader>
                </Empty>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border/60 bg-muted/30">
                                <th className="sticky left-0 z-10 bg-muted/30 px-6 py-2.5 text-left text-xs font-medium text-muted-foreground backdrop-blur">
                                    Date
                                </th>
                                <th className="min-w-[100px] px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                                    Pages
                                </th>
                                <th className="min-w-[100px] px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                                    Time
                                </th>
                                <th className="min-w-[200px] px-6 py-2.5 text-left text-xs font-medium text-muted-foreground">
                                    Notes
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                            {recordings.map((recording) => {
                                const notes =
                                    recording.notes &&
                                    recording.notes.trim().length > 0
                                        ? recording.notes
                                        : null;
                                return (
                                    <tr
                                        key={recording.id}
                                        className="group transition-colors hover:bg-muted/30"
                                    >
                                        <td className="sticky left-0 z-10 whitespace-nowrap bg-card px-6 py-3 align-top font-medium text-foreground transition-colors group-hover:bg-muted/30">
                                            {DatesUtils.formatDate(
                                                recording.date,
                                            )}
                                        </td>
                                        <td className="px-4 py-3 align-top tabular-nums text-foreground">
                                            {recording.pages}
                                        </td>
                                        <td className="px-4 py-3 align-top tabular-nums text-foreground">
                                            {recording.minutes ? (
                                                TextUtils.formatDurationShort(
                                                    recording.minutes,
                                                )
                                            ) : (
                                                <span className="text-muted-foreground/40">
                                                    —
                                                </span>
                                            )}
                                        </td>
                                        <td className="max-w-[360px] px-6 py-3 align-top">
                                            {notes ? (
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <p className="line-clamp-1 cursor-default text-muted-foreground">
                                                            {notes}
                                                        </p>
                                                    </TooltipTrigger>
                                                    <TooltipContent className="max-w-xs">
                                                        {notes}
                                                    </TooltipContent>
                                                </Tooltip>
                                            ) : (
                                                <span className="text-muted-foreground/40">
                                                    —
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {recordings.length > 0 && totalPages > 0 && (
                <div className="border-t border-border/60 py-4">
                    <SmartPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        setCurrentPage={
                            setCurrentPage as (page: number) => void
                        }
                    />
                </div>
            )}

            <DeleteDialog
                open={showAutoMergeDialog}
                onOpenChange={setShowAutoMergeDialog}
                title="Auto Merge"
                description="Are you sure you want to perform an auto merge? 
                This action will automatically merge the current recordings
                with the latest data."
                onConfirm={handleAutoMerge}
            />
        </Card>
    );
};
