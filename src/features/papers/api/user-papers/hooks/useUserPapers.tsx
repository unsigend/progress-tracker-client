import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { UserPaperQuery, UserPapersWithPaper } from "../model/model";
import type { UserPapersResponseDto } from "@/lib/api/api";
import { mapToUserPapers } from "../model/mapper";

/**
 * useUserPapers - Hook for fetching user papers
 * @param query - The query for fetching user papers
 * @returns useQuery hook for fetching user papers
 */
export const useUserPapers = (query: UserPaperQuery) => {
    return useQuery({
        queryKey: API_KEY_FACTORY().USER_PAPERS.LIST(query),
        queryFn: async (): Promise<UserPapersWithPaper> => {
            const response = await ApiClient.api.userPaperControllerFindAll({
                field: query.field,
                value: query.value,
                sort: query.sort,
                order: query.order,
                limit: query.limit,
                page: query.page,
                expand: true,
            });
            const userPapersResponse: UserPapersResponseDto = response.data;
            return mapToUserPapers(userPapersResponse);
        },
    });
};
