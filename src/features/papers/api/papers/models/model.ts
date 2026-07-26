/**
 * Paper - Interface for a paper
 */
export interface Paper {
    id: string;
    title: string;
    authors: string[];
    year: number;
    abstract: string | null;
    categories: string[];
    fileUrl: string | null;
    isPublic: boolean;
    createdById: string;
    createdAt: string;
    updatedAt: string;
}

/**
 * PaperCreate - Interface for creating a paper
 */
export interface PaperCreate {
    title: string;
    authors: string[];
    year: number;
    abstract?: string;
    categories?: string[];
    isPublic?: boolean;
    /** Required PDF file for create */
    paperFile: File;
}

/**
 * PaperUpdate - Interface for updating a paper
 */
export interface PaperUpdate {
    title?: string;
    authors?: string[];
    year?: number;
    abstract?: string;
    categories?: string[];
    isPublic?: boolean;
    /** Optional replacement PDF file */
    paperFile?: File;
}

/**
 * Papers - Interface for a list of papers
 */
export interface Papers {
    papers: Paper[];
    totalCount: number;
}

/**
 * PapersQuery - Interface for querying papers
 */
export interface PapersQuery {
    field?: string;
    value?: string;
    sort?: string;
    order?: "asc" | "desc";
    limit?: number;
    page?: number;
}

/**
 * PaperCategory - Interface for a paper category
 */
export interface PaperCategory {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
}
