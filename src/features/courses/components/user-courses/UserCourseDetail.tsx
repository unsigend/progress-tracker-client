import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    BookOpen,
    CalendarCheck,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    Clock,
    ExternalLink,
    Flag,
    GraduationCap,
    PieChart,
    Trash2,
} from "lucide-react";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import { BackButton } from "@/components/common/BackButton";
import { RecordingsGraph } from "../recordings/RecordingsGraph";
import { useUserCourse } from "@/features/courses/api/user-courses/hooks/useUserCourse";
import { useDeleteUserCourse } from "@/features/courses/api/user-courses/hooks/useDeleteUserCourse";
import { useMarkAsComplete } from "@/features/courses/api/user-courses/hooks/useMarkAsComplete";
import { findUniversityLogo } from "@/features/courses/constants/university-logos";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { DatesUtils } from "@/lib/utils/dates";
import { cn } from "@/lib/utils";

const formatCategory = (category: string) =>
    category.charAt(0).toUpperCase() + category.slice(1);

/**
 * StatCell - A labeled stat in the course progress strip
 */
const StatCell = ({
    icon,
    label,
    children,
}: {
    icon: ReactNode;
    label: string;
    children: ReactNode;
}) => (
    <div className="flex items-center gap-3 bg-card px-6 py-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4">
            {icon}
        </span>
        <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{label}</p>
            <div className="truncate text-sm font-medium text-foreground">
                {children}
            </div>
        </div>
    </div>
);

const HeroBackground = () => (
    <>
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--color-muted),transparent_65%)]"
        />
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
    </>
);

/**
 * UserCourseDetail - Smart component for displaying user course details
 * Handles its own data fetching, actions, and UI rendering
 * @param userCourseId - The user course ID to display
 * @returns UserCourseDetail component
 */
export const UserCourseDetail = ({
    userCourseId,
}: {
    userCourseId: string;
}) => {
    const navigate = useNavigate();
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const { data: userCourse, isLoading } = useUserCourse(userCourseId);
    const { mutate: deleteUserCourse } = useDeleteUserCourse(userCourseId);
    const { markAsComplete } = useMarkAsComplete();

    const handleMarkAsComplete = async () => {
        await markAsComplete(userCourseId);
        toast.success("Course marked as complete");
    };

    const handleDeleteClick = () => {
        setShowDeleteDialog(true);
    };

    const handleDelete = () => {
        deleteUserCourse(undefined, {
            onSuccess: () => {
                toast.success("User course deleted successfully");
                navigate(ROUTES_CONSTANTS.DASHBOARD().COURSES().HOME());
            },
        });
        setShowDeleteDialog(false);
    };

    if (isLoading || !userCourse || !userCourse.course) {
        return (
            <Card className="gap-0 overflow-hidden border-border/60 py-0">
                <div className="relative border-b border-border/60 px-6 pb-8 pt-6 sm:px-10">
                    <HeroBackground />
                    <div className="relative">
                        <div className="mb-8">
                            <BackButton
                                onClick={() =>
                                    navigate(
                                        ROUTES_CONSTANTS.DASHBOARD()
                                            .COURSES()
                                            .HOME(),
                                    )
                                }
                            />
                        </div>
                        <div className="flex items-start gap-5">
                            <Skeleton className="size-16 rounded-2xl" />
                            <div className="flex-1 space-y-3">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-9 w-3/4" />
                                <Skeleton className="h-6 w-40" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-3">
                    <div className="space-y-3 lg:col-span-2">
                        <Skeleton className="h-5 w-40" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                    </div>
                    <Skeleton className="h-56 rounded-xl" />
                </div>
            </Card>
        );
    }

    const course = userCourse.course;
    const isCompleted = userCourse.status === "COMPLETED";
    const canMarkAsComplete = !isCompleted;
    const source = course.source?.trim() || "";
    const logo = findUniversityLogo(source);
    const categories = (course.categories || []).filter(
        (category) => category && category.trim() !== "",
    );
    const duration = DatesUtils.formatDuration(userCourse.totalMinutes);

    return (
        <Card className="gap-0 overflow-hidden border-border/60 py-0">
            {/* Hero */}
            <div className="relative border-b border-border/60 px-6 pb-8 pt-6 sm:px-10 sm:pb-10">
                <HeroBackground />
                <div className="relative">
                    <div className="mb-8 flex items-center justify-between gap-3">
                        <BackButton onClick={() => navigate(-1)} />
                        <div className="flex items-center gap-2">
                            {course.officialWebsiteUrl && (
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="hidden rounded-full bg-background sm:inline-flex"
                                >
                                    <a
                                        href={course.officialWebsiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <ExternalLink />
                                        Course Website
                                    </a>
                                </Button>
                            )}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="rounded-full bg-background"
                                    >
                                        Actions
                                        <ChevronDown />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-48"
                                >
                                    {canMarkAsComplete && (
                                        <>
                                            <DropdownMenuItem
                                                onClick={handleMarkAsComplete}
                                                disabled={!canMarkAsComplete}
                                            >
                                                <CheckCircle2 />
                                                Mark as Complete
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                        </>
                                    )}
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={handleDeleteClick}
                                    >
                                        <Trash2 />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                        <Avatar className="size-16 rounded-2xl border border-border/60 bg-background shadow-sm sm:size-20">
                            {logo && (
                                <AvatarImage
                                    src={logo.url}
                                    alt={logo.name}
                                    className="object-contain p-2"
                                />
                            )}
                            <AvatarFallback className="rounded-2xl bg-muted text-muted-foreground">
                                <GraduationCap className="size-7" />
                            </AvatarFallback>
                        </Avatar>

                        <div className="min-w-0 flex-1 space-y-3">
                            {source && (
                                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                    {source}
                                </p>
                            )}
                            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                                {course.name}
                            </h1>
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                <Badge
                                    variant="outline"
                                    className={cn(
                                        "gap-1.5 rounded-full px-2.5 py-1 font-medium",
                                        isCompleted
                                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                            : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
                                    )}
                                >
                                    <span
                                        className={cn(
                                            "size-1.5 rounded-full",
                                            isCompleted
                                                ? "bg-emerald-500"
                                                : "bg-amber-500",
                                        )}
                                    />
                                    {isCompleted ? "Completed" : "In Progress"}
                                </Badge>
                                {categories.map((category, index) => (
                                    <Badge
                                        key={index}
                                        variant="secondary"
                                        className="rounded-full px-2.5 py-1 font-medium text-muted-foreground"
                                    >
                                        {formatCategory(category)}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Progress strip */}
            <div className="grid grid-cols-1 gap-px border-b border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
                <StatCell icon={<Flag />} label="Started">
                    {userCourse.startDate
                        ? DatesUtils.formatDate(userCourse.startDate)
                        : "Not started"}
                </StatCell>
                <StatCell icon={<CalendarCheck />} label="Completed">
                    {userCourse.completedDate
                        ? DatesUtils.formatDate(userCourse.completedDate)
                        : "Not completed yet"}
                </StatCell>
                <StatCell icon={<CalendarDays />} label="Days studied">
                    {userCourse.totalDays}{" "}
                    {userCourse.totalDays === 1 ? "day" : "days"}
                </StatCell>
                <StatCell icon={<Clock />} label="Time spent">
                    {duration.value} {duration.unit}
                </StatCell>
            </div>

            {/* Body */}
            <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-3">
                <section className="space-y-3 lg:col-span-2">
                    <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                        <BookOpen className="size-5 text-muted-foreground" />
                        Overview
                    </h2>
                    {course.description ? (
                        <p className="whitespace-pre-wrap text-[15px] leading-7 text-muted-foreground">
                            {course.description}
                        </p>
                    ) : (
                        <p className="text-sm italic text-muted-foreground">
                            No description has been added yet.
                        </p>
                    )}
                </section>

                <aside className="flex h-full flex-col rounded-xl border border-border/60 bg-gradient-to-br from-muted/60 to-background p-5">
                    <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                        <PieChart className="size-4 text-muted-foreground" />
                        Time Breakdown
                    </h2>
                    <div className="flex flex-1 items-center pt-4">
                        <RecordingsGraph
                            userCourseId={userCourse.id}
                            variant="inline"
                        />
                    </div>
                </aside>
            </div>

            <DeleteDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
                title="Delete Course"
                description="Are you sure you want to delete this course? This action cannot be undone and will remove all associated progress."
                onConfirm={handleDelete}
            />
        </Card>
    );
};
