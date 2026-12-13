import { useMemo } from "react";
import { Clock, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { PieChart } from "@/components/charts/PieChart";
import { useCourseRecordingDetail } from "@/features/courses/api/statistics/hooks/useCourseRecordingDetail";
import { TextUtils } from "@/lib/utils/text";

/**
 * RecordingCategoryData - Interface for categorized recording data
 */
interface RecordingCategoryData {
    key: string;
    value: number;
}

/**
 * formatRecordType - Format record type for display
 * @param recordType - The record type to format
 * @returns Formatted record type string
 */
const formatRecordType = (recordType: string): string => {
    return recordType.charAt(0) + recordType.slice(1).toLowerCase();
};

/**
 * categorizeRecordingsByType - Categorize recordings by type from minutesByType
 */
const categorizeRecordingsByType = (
    minutesByType: Record<string, number>,
): RecordingCategoryData[] => {
    return Object.entries(minutesByType)
        .map(([key, value]) => ({
            key: formatRecordType(key),
            value,
        }))
        .sort((a, b) => b.value - a.value);
};

/**
 * Get legend color by index
 */
const getLegendColor = (index: number): string => {
    const colors = [
        "#3b82f6", // Blue
        "#10b981", // Green
        "#ef4444", // Red
        "#f59e0b", // Yellow
        "#8b5cf6", // Purple
        "#06b6d4", // Cyan
        "#f97316", // Orange
        "#ec4899", // Pink
        "#14b8a6", // Teal
        "#84cc16", // Lime
    ];
    return colors[index % colors.length];
};

/**
 * RecordingsGraphProps - Interface for RecordingsGraph component props
 */
interface RecordingsGraphProps {
    userCourseId: string;
    /** "stacked" shows a centered chart for list cards, "inline" places the legend beside the chart */
    variant?: "stacked" | "inline";
}

/**
 * RecordingsGraph - Component for displaying course recordings statistics with pie chart
 * Handles its own data fetching for recordings
 * @param props - The props for the RecordingsGraph component
 * @param props.userCourseId - The user course ID to fetch recordings for
 * @param props.variant - Layout variant (default: "stacked")
 * @returns RecordingsGraph component
 */
export const RecordingsGraph = ({
    userCourseId,
    variant = "stacked",
}: RecordingsGraphProps) => {
    const { data: statisticsData, isLoading } =
        useCourseRecordingDetail(userCourseId);

    const categorizedData = useMemo(() => {
        if (!statisticsData?.minutesByType) {
            return [];
        }
        return categorizeRecordingsByType(statisticsData.minutesByType);
    }, [statisticsData?.minutesByType]);

    const hasRecordings = categorizedData.length > 0;

    const totalMinutes = statisticsData?.totalMinutes ?? 0;
    const totalTimeFormatted = TextUtils.formatDurationShort(totalMinutes);

    if (variant === "stacked") {
        return (
            <div className="flex items-center justify-center p-2.5 bg-muted/10 w-full lg:w-[250px] h-full min-h-[200px] lg:min-h-[250px]">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-4">
                        <Loader2 className="size-5 animate-spin text-muted-foreground" />
                        <p className="text-[10px] text-muted-foreground mt-1">
                            Loading...
                        </p>
                    </div>
                ) : hasRecordings ? (
                    <div className="flex flex-col items-center w-full gap-1.5">
                        <div className="text-center">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                                Time Spent
                            </p>
                            <p className="text-2xl font-bold text-foreground leading-tight">
                                {totalTimeFormatted}
                            </p>
                        </div>

                        <div className="w-full max-w-[150px] -my-1">
                            <PieChart
                                data={categorizedData.map((item, index) => ({
                                    ...item,
                                    fill: getLegendColor(index),
                                }))}
                                className="w-full aspect-square"
                                showTooltip={true}
                                innerRadius={32}
                                outerRadius={58}
                                showLegend={false}
                            />
                        </div>

                        <div className="flex items-center justify-center gap-1.5 flex-wrap text-[10px]">
                            {categorizedData.map((item, index) => (
                                <div
                                    key={item.key}
                                    className="flex items-center gap-1"
                                >
                                    <div
                                        className="h-1.5 w-1.5 shrink-0 rounded-[2px]"
                                        style={{
                                            backgroundColor:
                                                getLegendColor(index),
                                        }}
                                    />
                                    <span className="text-muted-foreground font-semibold">
                                        {item.key}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-5 text-center">
                        <div className="rounded-full bg-muted p-2 mb-1">
                            <Loader2 className="size-4 text-muted-foreground" />
                        </div>
                        <p className="text-xs text-muted-foreground font-semibold">
                            No recordings yet
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                            Start tracking
                        </p>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="w-full">
            {isLoading ? (
                <div className="flex items-center gap-5">
                    <Skeleton className="size-28 shrink-0 rounded-full" />
                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-4 w-3/5" />
                    </div>
                </div>
            ) : hasRecordings ? (
                <div className="flex items-center gap-5">
                    <div className="relative size-28 shrink-0">
                        <PieChart
                            data={categorizedData.map((item, index) => ({
                                ...item,
                                fill: getLegendColor(index),
                            }))}
                            className="size-full"
                            showTooltip={true}
                            innerRadius={38}
                            outerRadius={54}
                            showLegend={false}
                        />
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-base font-semibold leading-none tabular-nums text-foreground">
                                {totalTimeFormatted}
                            </span>
                            <span className="mt-0.5 text-[10px] text-muted-foreground">
                                total
                            </span>
                        </div>
                    </div>

                    <ul className="min-w-0 flex-1 space-y-2">
                        {categorizedData.map((item, index) => (
                            <li
                                key={item.key}
                                className="flex items-center gap-2 text-sm"
                            >
                                <span
                                    className="size-2 shrink-0 rounded-full"
                                    style={{
                                        backgroundColor: getLegendColor(index),
                                    }}
                                />
                                <span className="truncate text-muted-foreground">
                                    {item.key}
                                </span>
                                <span className="ml-auto font-medium tabular-nums text-foreground">
                                    {TextUtils.formatDurationShort(item.value)}
                                </span>
                                <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">
                                    {totalMinutes > 0
                                        ? Math.round(
                                              (item.value / totalMinutes) * 100,
                                          )
                                        : 0}
                                    %
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                    <span className="mb-2 flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <Clock className="size-4" />
                    </span>
                    <p className="text-sm font-medium text-foreground">
                        No recordings yet
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Log a study session to see your breakdown.
                    </p>
                </div>
            )}
        </div>
    );
};
