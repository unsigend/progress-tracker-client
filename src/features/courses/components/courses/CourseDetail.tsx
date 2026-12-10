import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { format } from "date-fns";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    BookOpen,
    Building2,
    CalendarDays,
    ChevronDown,
    ExternalLink,
    Globe,
    GraduationCap,
    History,
    Lock,
    Pencil,
    Plus,
    Tag,
    Trash2,
} from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import { useCourse } from "@/features/courses/api/courses/hooks/useCourse";
import { useDeleteCourse } from "@/features/courses/api/courses/hooks/useDeleteCourse";
import { useCreateUserCourse } from "@/features/courses/api/user-courses/hooks/useCreateUserCourse";
import { useMe } from "@/entities/users/hooks/useMe";
import { UserRole } from "@/entities/users/models/model";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { findUniversityLogo } from "@/features/courses/constants/university-logos";

const formatCategory = (category: string) =>
    category.charAt(0).toUpperCase() + category.slice(1);

const formatDate = (value: string) => format(new Date(value), "MMM d, yyyy");

/**
 * DetailRow - A labeled stat in the course details strip
 */
const DetailRow = ({
    icon,
    label,
    children,
}: {
    icon: ReactNode;
    label: string;
    children: ReactNode;
}) => (
    <div className="flex items-center gap-3 bg-card px-6 py-4 sm:px-10 lg:px-6 lg:first:pl-10">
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

/**
 * CourseDetailProps - Interface for CourseDetail component props
 */
interface CourseDetailProps {
    courseId: string;
}

/**
 * CourseDetail - Smart component for displaying course details
 * Handles data fetching, actions (add, edit, delete), and UI rendering
 * @param props - The props for the CourseDetail component
 * @param props.courseId - The course ID to display
 * @returns CourseDetail component
 */
export const CourseDetail = ({ courseId }: CourseDetailProps) => {
    const navigate = useNavigate();
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const { data: course, isLoading } = useCourse(courseId);
    const { mutate: createUserCourse } = useCreateUserCourse();
    const { data: currentUser } = useMe();
    const { mutate: deleteCourse } = useDeleteCourse(courseId);

    // Check if user has permission to edit/delete
    const hasPermission =
        !!course &&
        !!currentUser &&
        (course.createdById === currentUser.id ||
            currentUser.role === UserRole.ADMIN);

    const handleAddClick = () => {
        createUserCourse(
            { courseId },
            {
                onSuccess: () => {
                    toast.success("Course added successfully");
                    navigate(
                        ROUTES_CONSTANTS.DASHBOARD().COURSES().LIST().HOME()
                    );
                },
            }
        );
    };

    const handleEditClick = () => {
        navigate(ROUTES_CONSTANTS.DASHBOARD().COURSES().LIST().EDIT(courseId));
    };

    const handleDeleteClick = () => {
        setShowDeleteDialog(true);
    };

    const handleDeleteConfirm = () => {
        deleteCourse(undefined, {
            onSuccess: () => {
                toast.success("Course deleted successfully");
                navigate(ROUTES_CONSTANTS.DASHBOARD().COURSES().LIST().HOME());
            },
        });
    };

    const source = course?.source?.trim() || "";
    const logo = findUniversityLogo(source);
    const websiteUrl = course?.officialWebsiteUrl?.trim() || "";
    const description = course?.description?.trim() || "";
    const categories = (course?.categories || []).filter(
        (category) => category && category.trim() !== ""
    );

    return (
        <div className="w-full max-w-7xl">
            <Card className="gap-0 overflow-hidden border-border/60 py-0">
                {/* Hero */}
                <div className="relative border-b border-border/60 px-6 pb-8 pt-6 sm:px-10 sm:pb-10">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,var(--color-muted),transparent_65%)]"
                    />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
                    />

                    <div className="relative">
                        <div className="mb-8 flex items-center justify-between gap-3">
                            <BackButton onClick={() => navigate(-1)} />

                            <div className="flex items-center gap-2">
                                {websiteUrl && (
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="hidden rounded-full bg-background sm:inline-flex"
                                    >
                                        <a
                                            href={websiteUrl}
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
                                        className="w-44"
                                    >
                                        <DropdownMenuItem
                                            onClick={handleAddClick}
                                        >
                                            <Plus />
                                            Add
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={handleEditClick}
                                            disabled={!hasPermission}
                                        >
                                            <Pencil />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            variant="destructive"
                                            onClick={handleDeleteClick}
                                            disabled={!hasPermission}
                                        >
                                            <Trash2 />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        {isLoading ? (
                            <div className="flex items-start gap-5">
                                <Skeleton className="size-16 rounded-2xl" />
                                <div className="flex-1 space-y-3">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-9 w-3/4" />
                                    <Skeleton className="h-6 w-40" />
                                </div>
                            </div>
                        ) : (
                            course && (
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
                                                className="gap-1.5 rounded-full bg-background px-2.5 py-1 font-medium text-muted-foreground"
                                            >
                                                {course.isPublic ? (
                                                    <Globe />
                                                ) : (
                                                    <Lock />
                                                )}
                                                {course.isPublic
                                                    ? "Public"
                                                    : "Private"}
                                            </Badge>
                                            {categories.map(
                                                (category, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant="secondary"
                                                        className="rounded-full px-2.5 py-1 font-medium text-muted-foreground"
                                                    >
                                                        {formatCategory(
                                                            category
                                                        )}
                                                    </Badge>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>

                {/* Body */}
                {isLoading ? (
                    <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-3">
                        <div className="space-y-3 lg:col-span-2">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                        </div>
                        <Skeleton className="h-48 rounded-xl" />
                    </div>
                ) : course ? (
                    <>
                        <div className="grid grid-cols-1 gap-px border-b border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
                            <DetailRow icon={<Building2 />} label="Institution">
                                {source || "Independent"}
                            </DetailRow>
                            <DetailRow
                                icon={course.isPublic ? <Globe /> : <Lock />}
                                label="Visibility"
                            >
                                {course.isPublic
                                    ? "Public course"
                                    : "Private course"}
                            </DetailRow>
                            <DetailRow icon={<CalendarDays />} label="Created">
                                {formatDate(course.createdAt)}
                            </DetailRow>
                            <DetailRow icon={<History />} label="Last updated">
                                {formatDate(course.updatedAt)}
                            </DetailRow>
                        </div>

                        <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-3">
                            <div className="space-y-8 lg:col-span-2">
                                <section className="space-y-3">
                                    <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                                        <BookOpen className="size-5 text-muted-foreground" />
                                        About This Course
                                    </h2>
                                    {description ? (
                                        <p className="whitespace-pre-wrap text-[15px] leading-7 text-muted-foreground">
                                            {description}
                                        </p>
                                    ) : (
                                        <p className="text-sm italic text-muted-foreground">
                                            No description has been added yet.
                                        </p>
                                    )}
                                </section>

                                {categories.length > 0 && (
                                    <section className="space-y-3">
                                        <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
                                            <Tag className="size-5 text-muted-foreground" />
                                            Topics Covered
                                        </h2>
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            {categories.map(
                                                (category, index) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/30 px-4 py-3"
                                                    >
                                                        <span className="flex size-8 items-center justify-center rounded-lg bg-background text-xs font-semibold text-foreground shadow-sm">
                                                            {String(
                                                                index + 1
                                                            ).padStart(2, "0")}
                                                        </span>
                                                        <span className="truncate text-sm font-medium text-foreground">
                                                            {formatCategory(
                                                                category
                                                            )}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </section>
                                )}
                            </div>

                            <aside className="flex h-full flex-col rounded-xl border border-border/60 bg-gradient-to-br from-muted/60 to-background p-6">
                                <span className="flex size-10 items-center justify-center rounded-xl bg-background text-foreground shadow-sm">
                                    <GraduationCap className="size-5" />
                                </span>
                                <p className="mt-4 text-base font-semibold text-foreground">
                                    Start tracking this course
                                </p>
                                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                    Add it to your courses to log study
                                    sessions and follow your progress.
                                </p>
                                <div className="mt-auto space-y-2 pt-6">
                                    <Button
                                        className="w-full rounded-full"
                                        onClick={handleAddClick}
                                    >
                                        <Plus />
                                        Add to My Courses
                                    </Button>
                                    {websiteUrl && (
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="w-full rounded-full bg-background"
                                        >
                                            <a
                                                href={websiteUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <ExternalLink />
                                                Visit Course Website
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </aside>
                        </div>
                    </>
                ) : (
                    <Empty className="py-20">
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <GraduationCap />
                            </EmptyMedia>
                            <EmptyTitle>Course not found</EmptyTitle>
                            <EmptyDescription>
                                This course may have been removed or you
                                don&apos;t have access to it.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                )}
            </Card>

            {/* Delete Confirmation Dialog */}
            <DeleteDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
                title="Delete Course"
                description="Are you sure you want to delete this course? This action cannot be undone."
                onConfirm={handleDeleteConfirm}
            />
        </div>
    );
};
