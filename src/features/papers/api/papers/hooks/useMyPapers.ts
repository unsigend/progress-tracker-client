import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { Papers } from "../models/model";
import { mapToPapers } from "../models/mapper";
import type { PapersResponseDto } from "@/lib/api/api";

/**
 * useMyPapers - Hook for getting papers owned by the current user
 * @param isPrivate - Whether to get private papers (true) or all my papers (false)
 * @returns useQuery hook for getting my papers
 */
export const useMyPapers = (isPrivate: boolean = false) => {
    return useQuery({
        queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(isPrivate),
        queryFn: async (): Promise<Papers> => {
            const response = await ApiClient.api.paperControllerMyPapers({
                field: "isPublic",
                value: isPrivate ? "false" : undefined,
            });
            const papersResponse: PapersResponseDto = response.data;
            return mapToPapers(papersResponse);
        },
    });
};
