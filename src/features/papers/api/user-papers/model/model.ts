import type { Paper } from "@/features/papers/api/papers/models/model";

/**
 * UserPaperStatusType - Type for the status of a user paper
 */
export type UserPaperStatusType = "IN_PROGRESS" | "COMPLETED";

/**
 * UserPaper - Interface for a user paper
 */
export interface UserPaper {
    id: string;
    paperId: string;
    status: UserPaperStatusType;
    totalMinutes: number;
    completedDate: string | null;
    createdAt: string;
    updatedAt: string;
}

/**
 * UserPapers - Interface for a list of user papers
 */
export interface UserPapers {
    userPapers: UserPaper[];
    totalCount: number;
}

/**
 * UserPaperCreate - Interface for creating a user paper
 */
export interface UserPaperCreate {
    paperId: string;
}

/**
 * UserPaperQuery - Interface for querying user papers
 */
export interface UserPaperQuery {
    field?: string;
    value?: string;
    sort?: "createdAt" | "updatedAt" | "completedDate" | "totalMinutes";
    order?: "asc" | "desc";
    page: number;
    limit: number;
}

/**
 * UserPaperWithPaper - Interface for a user paper with nested paper
 */
export interface UserPaperWithPaper extends UserPaper {
    paper: Paper | null;
}

/**
 * UserPapersWithPaper - Interface for a list of user papers with nested paper
 */
export interface UserPapersWithPaper {
    userPapers: UserPaperWithPaper[];
    totalCount: number;
}
