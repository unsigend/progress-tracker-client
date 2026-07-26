import type {
    UserPaperResponseDto,
    UserPapersResponseDto,
} from "@/lib/api/api";
import { mapToPaper } from "@/features/papers/api/papers/models/mapper";
import type {
    UserPaper,
    UserPapersWithPaper,
    UserPaperWithPaper,
} from "./model";

/**
 * mapToUserPaper - Map a UserPaperResponseDto to a UserPaperWithPaper
 * @param userPaper - The UserPaperResponseDto to map
 * @returns The mapped UserPaperWithPaper
 */
export const mapToUserPaper = (
    userPaper: UserPaperResponseDto
): UserPaperWithPaper => {
    return {
        id: userPaper.id,
        paperId: userPaper.paperId,
        status: userPaper.status,
        totalMinutes: userPaper.totalMinutes,
        completedDate: userPaper.completedDate,
        createdAt: userPaper.createdAt,
        updatedAt: userPaper.updatedAt,
        paper: userPaper.paper ? mapToPaper(userPaper.paper) : null,
    };
};

/**
 * mapToUserPapers - Map a UserPapersResponseDto to UserPapersWithPaper
 * @param userPapersResponse - The UserPapersResponseDto to map
 * @returns The mapped UserPapersWithPaper
 */
export const mapToUserPapers = (
    userPapersResponse: UserPapersResponseDto
): UserPapersWithPaper => {
    return {
        userPapers: userPapersResponse.userPapers.map(mapToUserPaper),
        totalCount: userPapersResponse.totalCount,
    };
};

/**
 * mapToUserPaperBase - Map to UserPaper without requiring nested paper
 * @param userPaper - The UserPaperResponseDto to map
 * @returns The mapped UserPaper
 */
export const mapToUserPaperBase = (
    userPaper: UserPaperResponseDto
): UserPaper => {
    return {
        id: userPaper.id,
        paperId: userPaper.paperId,
        status: userPaper.status,
        totalMinutes: userPaper.totalMinutes,
        completedDate: userPaper.completedDate,
        createdAt: userPaper.createdAt,
        updatedAt: userPaper.updatedAt,
    };
};
