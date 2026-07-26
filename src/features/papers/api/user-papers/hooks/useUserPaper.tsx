import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { UserPaperWithPaper } from "../model/model";
import type { UserPaperResponseDto } from "@/lib/api/api";
import { mapToUserPaper } from "../model/mapper";

/**
 * useUserPaper - Hook for fetching a user paper by id
 * @param id - The user paper id
 * @returns useQuery hook for fetching a user paper
 */
export const useUserPaper = (id: string) => {
    return useQuery({
        queryKey: API_KEY_FACTORY().USER_PAPERS.DETAIL(id),
        queryFn: async (): Promise<UserPaperWithPaper> => {
            const response = await ApiClient.api.userPaperControllerFindById(
                id,
                { expand: true }
            );
            const userPaperResponse: UserPaperResponseDto = response.data;
            return mapToUserPaper(userPaperResponse);
        },
        enabled: !!id,
    });
};
