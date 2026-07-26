import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { SearchBar } from "@/components/common/SearchBar";
import { SmartPagination } from "@/components/common/SmartPagination";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { usePapers } from "@/features/papers/api/papers/hooks/usePapers";
import { usePaperQuery } from "@/features/papers/api/papers/hooks/usePaperQuery";
import {
    formatAuthors,
    hasDisplayValue,
} from "@/features/papers/lib/format";
import { cn } from "@/lib/utils";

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

    return (
        <div className="w-full">
            <Card>
                <CardHeader className="pb-4">
                    <div className="flex justify-center mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Paper Library
                        </h1>
                    </div>

                    <div className="flex justify-center">
                        <div className="w-full max-w-2xl">
                            <SearchBar
                                placeholder="Search by title, author, or category..."
                                searchTerm={searchTerm}
                                setSearchTerm={setSearchTerm}
                                onClear={handleClear}
                                size="large"
                                onSubmit={handleSearchSubmit}
                            />
                        </div>
                    </div>

                    {displayCategories.length > 0 && (
                        <div className="mt-6">
                            <div className="flex flex-wrap items-center gap-2 justify-center">
                                {displayCategories.map((category) => (
                                    <Badge
                                        key={category}
                                        variant={
                                            selectedCategory === category
                                                ? "default"
                                                : "outline"
                                        }
                                        className={cn(
                                            "text-sm font-normal cursor-pointer transition-all duration-200",
                                            selectedCategory === category
                                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                                : "hover:bg-accent hover:text-accent-foreground"
                                        )}
                                        onClick={() =>
                                            handleCategoryClick(category)
                                        }
                                    >
                                        {category}
                                    </Badge>
                                ))}
                                {selectedCategory && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-xs h-6 px-2"
                                        onClick={() => setValue("")}
                                    >
                                        Clear filter
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end mt-4">
                        <Link
                            to={ROUTES_CONSTANTS.DASHBOARD()
                                .PAPERS()
                                .LIST()
                                .NEW()}
                        >
                            <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                            >
                                Add Paper
                            </Button>
                        </Link>
                    </div>
                </CardHeader>

                <CardContent className="min-h-[700px]">
                    {isLoading ? (
                        <div className="flex justify-center items-center py-30">
                            <Loader2 className="size-6 animate-spin" />
                        </div>
                    ) : papers.length > 0 ? (
                        <div className="space-y-3">
                            {papers.map((paper) => (
                                <div
                                    key={paper.id}
                                    className="group cursor-pointer rounded-xl border border-border/50 hover:border-border hover:bg-muted/30 transition-all duration-200 p-4 sm:p-5"
                                    onClick={() => handleNavigate(paper.id)}
                                >
                                    <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug tracking-tight line-clamp-2">
                                        {paper.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1.5">
                                        {formatAuthors(paper.authors)}
                                        <span className="mx-1.5">·</span>
                                        {paper.year}
                                    </p>
                                    {hasDisplayValue(paper.abstract) && (
                                        <p className="text-sm text-muted-foreground/90 mt-2.5 leading-relaxed line-clamp-2">
                                            {paper.abstract}
                                        </p>
                                    )}
                                    {paper.categories.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mt-3">
                                            {paper.categories.map((category) => (
                                                <Badge
                                                    key={category}
                                                    variant="secondary"
                                                    className="text-xs font-normal"
                                                >
                                                    {category}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center py-12">
                            <p className="text-muted-foreground text-sm">
                                No papers found
                            </p>
                        </div>
                    )}
                </CardContent>

                <div className="mt-5 pb-4">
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
