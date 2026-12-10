import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { SearchBar } from "@/components/common/SearchBar";
import { SmartPagination } from "@/components/common/SmartPagination";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FileText, Plus, SearchX } from "lucide-react";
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
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { usePapers } from "@/features/papers/api/papers/hooks/usePapers";
import { usePaperQuery } from "@/features/papers/api/papers/hooks/usePaperQuery";
import {
    PaperRow,
    PaperRowSkeleton,
} from "@/features/papers/components/papers/PaperRow";
import { cn } from "@/lib/utils";

const SKELETON_COUNT = 5;

const chipClassName = (active: boolean) =>
    cn(
        "inline-flex h-8 items-center rounded-full border px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        active
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border/70 bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground"
    );

/**
 * PapersList - Smart component for displaying the public paper library
 * @returns PapersList component
 */
export const PapersList = () => {
    const navigate = useNavigate();
    const { query, setPage, setValue } = usePaperQuery();
    const [totalPages, setTotalPages] = useState(0);
    const [searchTerm, setSearchTerm] = useState(
        query.value || PAPER_CONSTANTS.PAPER.DEFAULT_VALUE
    );
    const { data: papersData, isLoading } = usePapers(query);

    useEffect(() => {
        const totalCount = papersData?.totalCount;
        if (totalCount !== undefined) {
            setTotalPages(
                Math.ceil(
                    totalCount /
                        (query.limit || PAPER_CONSTANTS.PAPER.DEFAULT_LIMIT)
                )
            );
        }
    }, [papersData?.totalCount, query.limit]);

    useEffect(() => {
        setSearchTerm(query.value || PAPER_CONSTANTS.PAPER.DEFAULT_VALUE);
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
        const searchValue = query.value || PAPER_CONSTANTS.PAPER.DEFAULT_VALUE;
        const selectedCategory = searchValue
            ? PAPER_CONSTANTS.PAPER.PREDEFINED_CATEGORIES.find(
                  (cat) => cat.toLowerCase() === searchValue.toLowerCase()
              ) || null
            : null;

        if (selectedCategory === category) {
            setValue("");
        } else {
            setValue(category);
        }
    };

    const handleNavigate = (id: string) => {
        navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().DETAIL(id));
    };

    const papers = papersData?.papers || [];
    const searchValue = query.value || PAPER_CONSTANTS.PAPER.DEFAULT_VALUE;
    const selectedCategory = searchValue
        ? PAPER_CONSTANTS.PAPER.PREDEFINED_CATEGORIES.find(
              (cat) => cat.toLowerCase() === searchValue.toLowerCase()
          ) || null
        : null;

    const allCategories = Array.from(
        new Set(
            papers.flatMap((paper) => paper.categories || []).filter(Boolean)
        )
    ).sort();

    const displayCategories =
        allCategories.length > 0
            ? allCategories
            : PAPER_CONSTANTS.PAPER.PREDEFINED_CATEGORIES.slice(0, 12);

    const totalCount = papersData?.totalCount ?? 0;
    const newPaperPath = ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().NEW();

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
                            <FileText className="size-3.5" />
                            Paper Library
                        </span>
                        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Explore Research Papers
                        </h1>
                        <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
                            Read the classics, follow the ideas, and track
                            every paper you work through.
                        </p>

                        <div className="mt-8 w-full max-w-2xl">
                            <SearchBar
                                placeholder="Search by title, author, or category..."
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
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <h2 className="text-base font-semibold tracking-tight text-foreground">
                                {searchValue
                                    ? `Results for "${selectedCategory || searchValue}"`
                                    : "All Papers"}
                            </h2>
                            {!isLoading && (
                                <>
                                    <Separator
                                        orientation="vertical"
                                        className="data-[orientation=vertical]:h-4"
                                    />
                                    <span className="text-sm text-muted-foreground">
                                        {totalCount}{" "}
                                        {totalCount === 1 ? "paper" : "papers"}
                                    </span>
                                </>
                            )}
                        </div>
                        <Button asChild size="sm" className="rounded-full">
                            <Link to={newPaperPath}>
                                <Plus />
                                Add Paper
                            </Link>
                        </Button>
                    </div>

                    {isLoading ? (
                        <div className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/60">
                            {Array.from({ length: SKELETON_COUNT }).map(
                                (_, index) => (
                                    <PaperRowSkeleton key={index} />
                                )
                            )}
                        </div>
                    ) : papers.length > 0 ? (
                        <div className="divide-y divide-border/60 overflow-hidden rounded-xl border border-border/60">
                            {papers.map((paper) => (
                                <PaperRow
                                    key={paper.id}
                                    paper={paper}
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
                                <EmptyTitle>No papers found</EmptyTitle>
                                <EmptyDescription>
                                    {searchValue
                                        ? "Try a different keyword or browse another category."
                                        : "There are no papers yet. Add the first one to get started."}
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
                                        <Link to={newPaperPath}>
                                            <Plus />
                                            Add Paper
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
                            query.page || PAPER_CONSTANTS.PAPER.DEFAULT_PAGE
                        }
                        totalPages={totalPages}
                        setCurrentPage={setPage}
                    />
                </div>
            </Card>
        </div>
    );
};
