import type {
    PaperCategoryResponseDto,
    PaperResponseDto,
    PapersResponseDto,
} from "@/lib/api/api";
import { hasDisplayValue } from "@/features/papers/lib/format";
import type { Paper, PaperCategory, Papers } from "./model";

/**
 * normalizeOptionalText - Coerce empty / "undefined" API strings to null
 * @param value - Raw string from API
 * @returns Normalized string or null
 */
const normalizeOptionalText = (
    value: string | null | undefined
): string | null => {
    return hasDisplayValue(value) ? value.trim() : null;
};

/**
 * mapToPaper - Map a PaperResponseDto to a Paper
 * @param paper - The PaperResponseDto to map
 * @returns The mapped Paper
 */
export const mapToPaper = (paper: PaperResponseDto): Paper => {
    return {
        id: paper.id,
        title: paper.title,
        authors: (paper.authors || []).filter((author) =>
            hasDisplayValue(author)
        ),
        year: paper.year,
        abstract: normalizeOptionalText(paper.abstract),
        categories: (paper.categories || []).filter((category) =>
            hasDisplayValue(category)
        ),
        fileUrl: normalizeOptionalText(paper.fileUrl),
        isPublic: paper.isPublic,
        createdById: paper.createdById,
        createdAt: paper.createdAt,
        updatedAt: paper.updatedAt,
    };
};

/**
 * mapToPapers - Map a PapersResponseDto to Papers
 * @param papersResponse - The PapersResponseDto to map
 * @returns The mapped Papers
 */
export const mapToPapers = (papersResponse: PapersResponseDto): Papers => {
    return {
        papers: papersResponse.papers.map(mapToPaper),
        totalCount: papersResponse.totalCount,
    };
};

/**
 * mapToPaperCategory - Map a PaperCategoryResponseDto to a PaperCategory
 * @param category - The PaperCategoryResponseDto to map
 * @returns The mapped PaperCategory
 */
export const mapToPaperCategory = (
    category: PaperCategoryResponseDto
): PaperCategory => {
    return {
        id: category.id,
        name: category.name,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
    };
};
