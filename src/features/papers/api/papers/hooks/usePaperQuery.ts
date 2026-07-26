import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { useSearchParams } from "react-router";
import type { PapersQuery } from "../models/model";
import { useMemo } from "react";

/**
 * usePaperQuery - Hook for getting and setting paper query parameters
 * @returns The paper query parameters and setter functions
 */
export const usePaperQuery = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const query: PapersQuery = useMemo<PapersQuery>(() => {
        const page = searchParams.get("page")
            ? Number(searchParams.get("page"))
            : PAPER_CONSTANTS.PAPER.DEFAULT_PAGE;
        const limit = searchParams.get("limit")
            ? Number(searchParams.get("limit"))
            : PAPER_CONSTANTS.PAPER.DEFAULT_LIMIT;
        const value =
            searchParams.get("value") || PAPER_CONSTANTS.PAPER.DEFAULT_VALUE;

        return {
            page,
            limit,
            value,
            order: PAPER_CONSTANTS.PAPER.DEFAULT_ORDER,
            sort: PAPER_CONSTANTS.PAPER.DEFAULT_SORT,
        };
    }, [searchParams]);

    /**
     * setPage - Handler for setting the page
     * @param page - The page to set
     */
    const setPage = (page: number) => {
        const newParams = new URLSearchParams(searchParams);
        newParams.set("page", page.toString());
        setSearchParams(newParams);
    };

    /**
     * setValue - Handler for setting the value (search or category)
     * @param value - The value to set
     */
    const setValue = (value: string) => {
        const newParams = new URLSearchParams(searchParams);
        if (value && value.trim()) {
            newParams.set("value", value.trim());
        } else {
            newParams.delete("value");
        }
        newParams.set("page", PAPER_CONSTANTS.PAPER.DEFAULT_PAGE.toString());
        setSearchParams(newParams);
    };

    return {
        query,
        setPage,
        setValue,
    };
};
