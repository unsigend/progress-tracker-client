import { useMemo, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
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
import { CalendarDays, GraduationCap } from "lucide-react";
import { useCourseRecordings } from "@/features/courses/api/recordings/hooks/useRecordings";
import { COURSE_CONSTANTS } from "@/constants/course.constant";
import { TextUtils } from "@/lib/utils/text";
import { DatesUtils } from "@/lib/utils/dates";
import { SmartPagination } from "@/components/common/SmartPagination";
import type { DailyRecord } from "@/features/courses/api/recordings/models/model";

const SKELETON_ROWS = 4;

/**
 * RecordingListProps - Interface for RecordingList component props
 */
interface RecordingListProps {
    userCourseId: string;
}

/**
 * RecordingList - Smart component for displaying course recordings in a table format
 * Handles its own data fetching
 * @param props - The props for the RecordingList component
 * @param props.userCourseId - The user course ID to fetch recordings for
 * @returns RecordingList component
 */
export const RecordingList = ({ userCourseId }: RecordingListProps) => {
    const [currentPage, setCurrentPage] = useState(
        COURSE_CONSTANTS.COURSE.DEFAULT_PAGE,
    );

    const { data: recordingsData, isLoading } = useCourseRecordings(
        userCourseId,
        currentPage,
    );

    const [totalPages, setTotalPages] = useState(0);
    useEffect(() => {
        const totalDays = recordingsData?.totalDays;
        const pageSize = recordingsData?.pageSize;
        if (totalDays !== undefined && pageSize !== undefined) {
            setTotalPages(Math.ceil(totalDays / pageSize));
        }
    }, [recordingsData?.totalDays, recordingsData?.pageSize]);

    // Extract record types from current page's data and maintain predefined order
    const availableRecordTypes = useMemo(() => {
        const recordTypeSet = new Set<string>();
        const dailyRecords = recordingsData?.dailyRecords ?? [];

        // Collect all record types that appear in the current page's data
        dailyRecords.forEach((record) => {
            Object.keys(record).forEach((key) => {
                if (
                    key !== "date" &&
                    key !== "total" &&
                    typeof record[key] === "object" &&
                    record[key] !== null
                ) {
                    recordTypeSet.add(key);
                }
            });
        });

        // Get all predefined record types in order
        const predefinedTypes =
            COURSE_CONSTANTS.RECORDING.PREDEFINED_RECORD_TYPES;

        // Filter to only include record types that exist in the current page
        // and maintain the predefined order
        return predefinedTypes.filter((type) => recordTypeSet.has(type));
    }, [recordingsData?.dailyRecords]);

    // Sort daily records by date (oldest first)
    const sortedDailyRecords = useMemo(() => {
        const dailyRecords = recordingsData?.dailyRecords ?? [];
        return [...dailyRecords].sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        );
    }, [recordingsData?.dailyRecords]);

    /**
     * formatRecordType - Format record type for display
     * @param recordType - The record type to format
     * @returns Formatted record type string
     */
    const formatRecordType = (recordType: string): string => {
        return recordType.charAt(0) + recordType.slice(1).toLowerCase();
    };

    /**
     * formatMinutes - Format minutes for display
     * @param minutes - The minutes to format
     * @returns Formatted time string
     */
    const formatMinutes = (minutes: number): string => {
        return minutes === 0 ? "N/A" : TextUtils.formatDurationShort(minutes);
    };

    /**
     * formatNotes - Format notes for display
     * @param notes - The notes to format
     * @returns Formatted notes string or placeholder
     */
    const formatNotes = (notes: string | null): string | null => {
        if (!notes || notes.trim().length === 0) {
            return null;
        }
        return notes;
    };

    /**
     * getRecordTypeData - Get record type data from daily record
     * @param record - The daily record
     * @param recordType - The record type to get
     * @returns Record type data or null
     */
    const getRecordTypeData = (
        record: DailyRecord,
        recordType: string,
    ): { minutes: number; notes: string | null } | null => {
        const data = record[recordType];
        if (
            data &&
            typeof data === "object" &&
            data !== null &&
            "minutes" in data &&
            "notes" in data
        ) {
            return data as { minutes: number; notes: string | null };
        }
        return null;
    };

    return (
        <Card className="mb-8 gap-0 overflow-hidden py-0">
            <div className="flex items-center gap-2.5 border-b border-border/60 px-6 py-4">
                <CalendarDays className="size-4 text-muted-foreground" />
                <h2 className="text-base font-semibold tracking-tight text-foreground">
                    Course Recordings
                </h2>
            </div>

            {isLoading ? (
                <div className="space-y-3 p-6">
                    {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
                        <Skeleton key={index} className="h-8 w-full" />
                    ))}
                </div>
            ) : sortedDailyRecords.length === 0 ? (
                <Empty className="py-16">
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <GraduationCap />
                        </EmptyMedia>
                        <EmptyTitle>No recordings yet</EmptyTitle>
                        <EmptyDescription>
                            Start tracking your course progress to see your
                            study sessions here.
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
                                {availableRecordTypes.map((recordType) => (
                                    <th
                                        key={recordType}
                                        className="min-w-[140px] px-4 py-2.5 text-left text-xs font-medium text-muted-foreground"
                                    >
                                        {formatRecordType(recordType)}
                                    </th>
                                ))}
                                <th className="px-6 py-2.5 text-right text-xs font-medium text-muted-foreground">
                                    Total
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                            {sortedDailyRecords.map((record) => (
                                <tr
                                    key={record.date}
                                    className="group transition-colors hover:bg-muted/30"
                                >
                                    <td className="sticky left-0 z-10 whitespace-nowrap bg-card px-6 py-3 align-top font-medium text-foreground transition-colors group-hover:bg-muted/30">
                                        {DatesUtils.formatDate(record.date)}
                                    </td>
                                    {availableRecordTypes.map((recordType) => {
                                        const data = getRecordTypeData(
                                            record,
                                            recordType,
                                        );
                                        const notes = data
                                            ? formatNotes(data.notes)
                                            : null;
                                        return (
                                            <td
                                                key={recordType}
                                                className="max-w-[220px] px-4 py-3 align-top"
                                            >
                                                {data ? (
                                                    <>
                                                        <span className="tabular-nums text-foreground">
                                                            {formatMinutes(
                                                                data.minutes,
                                                            )}
                                                        </span>
                                                        {notes && (
                                                            <Tooltip>
                                                                <TooltipTrigger
                                                                    asChild
                                                                >
                                                                    <p className="mt-0.5 line-clamp-1 cursor-default text-xs text-muted-foreground">
                                                                        {notes}
                                                                    </p>
                                                                </TooltipTrigger>
                                                                <TooltipContent className="max-w-xs">
                                                                    {notes}
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        )}
                                                    </>
                                                ) : (
                                                    <span className="text-muted-foreground/40">
                                                        —
                                                    </span>
                                                )}
                                            </td>
                                        );
                                    })}
                                    <td className="px-6 py-3 text-right align-top font-semibold tabular-nums text-foreground">
                                        {formatMinutes(record.total)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {sortedDailyRecords.length > 0 && totalPages > 0 && (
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
        </Card>
    );
};
