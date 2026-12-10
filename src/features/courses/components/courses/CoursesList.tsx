import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { SearchBar } from "@/components/common/SearchBar";
import { SmartPagination } from "@/components/common/SmartPagination";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Plus, SearchX } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { COURSE_CONSTANTS } from "@/constants/course.constant";
import { useCourses } from "@/features/courses/api/courses/hooks/useCourses";
import { useCourseQuery } from "@/features/courses/api/courses/hooks/useCourseQuery";
import {
    CourseCard,
    CourseCardSkeleton,
} from "@/features/courses/components/courses/CourseCard";
import { cn } from "@/lib/utils";

const SKELETON_COUNT = 8;

const chipClassName = (active: boolean) =>
    cn(
        "inline-flex h-8 items-center rounded-full border px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        active
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border/70 bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground"
    );

/**
 * CoursesList - Smart component for displaying the course library
 * Handles data fetching, filtering, search, pagination, and UI rendering
 * @returns CoursesList component
 */
export const CoursesList = () => {
    const navigate = useNavigate();
    const { query, setPage, setValue } = useCourseQuery();
    const [totalPages, setTotalPages] = useState(0);
    const [searchTerm, setSearchTerm] = useState(
        query.value || COURSE_CONSTANTS.COURSE.DEFAULT_VALUE
    );
    const { data: coursesData, isLoading } = useCourses(query);

    useEffect(() => {
        const totalCount = coursesData?.totalCount;
        if (totalCount !== undefined) {
            setTotalPages(
                Math.ceil(
                    totalCount /
                        (query.limit || COURSE_CONSTANTS.COURSE.DEFAULT_LIMIT)
                )
            );
        }
    }, [coursesData?.totalCount, query.limit]);

    // Sync local searchTerm with query value
    useEffect(() => {
        setSearchTerm(query.value || COURSE_CONSTANTS.COURSE.DEFAULT_VALUE);
    }, [query.value]);

    const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setValue(searchTerm);
    };

    const handleClear = () => {
        setSearchTerm("");
        setValue("");
    };

    const handleCategoryClick = (category: string) => {
        const searchValue = query.value || COURSE_CONSTANTS.COURSE.DEFAULT_VALUE;
        const selectedCategory = searchValue
            ? COURSE_CONSTANTS.COURSE.PREDEFINED_CATEGORIES.find(
                  (cat) => cat.toLowerCase() === searchValue.toLowerCase()
              ) || null
            : null;

        if (selectedCategory === category) {
            // If clicking the same category, clear the search
            setValue("");
        } else {
            // Set the category as the search value
            setValue(category);
        }
    };

    const handleNavigate = (id: string) => {
        navigate(ROUTES_CONSTANTS.DASHBOARD().COURSES().LIST().DETAIL(id));
    };

    const courses = coursesData?.courses || [];
    const searchValue = query.value || COURSE_CONSTANTS.COURSE.DEFAULT_VALUE;
    const selectedCategory = searchValue
        ? COURSE_CONSTANTS.COURSE.PREDEFINED_CATEGORIES.find(
              (cat) => cat.toLowerCase() === searchValue.toLowerCase()
          ) || null
        : null;

    // Get unique categories from all courses
    const allCategories = Array.from(
        new Set(courses.flatMap((course) => course.categories || []).filter(Boolean))
    ).sort();

    // Display popular categories from predefined list if no courses yet
    const displayCategories =
        allCategories.length > 0
            ? allCategories
            : COURSE_CONSTANTS.COURSE.PREDEFINED_CATEGORIES.slice(0, 12);

    const totalCount = coursesData?.totalCount ?? 0;

    return (
        <div className="w-full">
            <Card className="gap-0 overflow-hidden py-0">
                <CardHeader className="relative gap-0 border-b border-border/60 px-6 py-10 sm:px-10">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-muted),transparent_70%)]"
                    />
                    <div className="relative flex flex-col items-center text-center">
                        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                            <BookOpen className="size-3.5" />
                            Course Library
                        </span>
                        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Explore Your Courses
                        </h1>
                        <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
                            Discover courses from top universities and keep
                            track of what you are learning.
                        </p>

                        <div className="mt-8 w-full max-w-2xl">
                            <SearchBar
                                placeholder="Search by category or course name..."
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                onClear={handleClear}
                                size="large"
                                onSubmit={handleSearchSubmit}
                            />
                        </div>

                        {displayCategories.length > 0 && (
                            <div className="mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
                                <button
                                    type="button"
                                    className={chipClassName(!searchValue)}
                                    onClick={() => setValue("")}
                                >
                                    All
                                </button>
                                {displayCategories.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        className={chipClassName(
                                            searchValue.toLowerCase() ===
                                                category.toLowerCase()
                                        )}
                                        onClick={() =>
                                            handleCategoryClick(category)
                                        }
                                    >
                                        {category.charAt(0).toUpperCase() +
                                            category.slice(1)}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </CardHeader>

                <CardContent className="px-6 py-6 sm:px-10">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <h2 className="text-base font-semibold tracking-tight text-foreground">
                                {searchValue
                                    ? `Results for "${selectedCategory || searchValue}"`
                                    : "All Courses"}
                            </h2>
                            {!isLoading && (
                                <>
                                    <Separator
                                        orientation="vertical"
                                        className="data-[orientation=vertical]:h-4"
                                    />
                                    <span className="text-sm text-muted-foreground">
                                        {totalCount}{" "}
                                        {totalCount === 1 ? "course" : "courses"}
                                    </span>
                                </>
                            )}
                        </div>
                        <Button asChild size="sm" className="rounded-full">
                            <Link
                                to={ROUTES_CONSTANTS.DASHBOARD()
                                    .COURSES()
                                    .LIST()
                                    .NEW()}
                            >
                                <Plus />
                                Create Course
                            </Link>
                        </Button>
                    </div>

                    {isLoading ? (
                        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                            {Array.from({ length: SKELETON_COUNT }).map(
                                (_, index) => (
                                    <CourseCardSkeleton key={index} />
                                )
                            )}
                        </div>
                    ) : courses.length > 0 ? (
                        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                            {courses.map((course) => (
                                <CourseCard
                                    key={course.id}
                                    course={course}
                                    onClick={handleNavigate}
                                />
                            ))}
                        </div>
                    ) : (
                        <Empty className="border border-border/70 py-16">
                            <EmptyHeader>
                                <EmptyMedia variant="icon">
                                    <SearchX />
                                </EmptyMedia>
                                <EmptyTitle>No courses found</EmptyTitle>
                                <EmptyDescription>
                                    {searchValue
                                        ? "Try a different keyword or browse another category."
                                        : "There are no courses yet. Create the first one to get started."}
                                </EmptyDescription>
                            </EmptyHeader>
                            <EmptyContent>
                                {searchValue ? (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="rounded-full"
                                        onClick={handleClear}
                                    >
                                        Clear search
                                    </Button>
                                ) : (
                                    <Button
                                        asChild
                                        size="sm"
                                        className="rounded-full"
                                    >
                                        <Link
                                            to={ROUTES_CONSTANTS.DASHBOARD()
                                                .COURSES()
                                                .LIST()
                                                .NEW()}
                                        >
                                            <Plus />
                                            Create Course
                                        </Link>
                                    </Button>
                                )}
                            </EmptyContent>
                        </Empty>
                    )}
                </CardContent>

                <div className="pb-8 pt-2">
                    <SmartPagination
                        currentPage={
                            query.page || COURSE_CONSTANTS.COURSE.DEFAULT_PAGE
                        }
                        totalPages={totalPages}
                        setCurrentPage={setPage}
                    />
                </div>
            </Card>
        </div>
    );
};
