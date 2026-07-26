import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { Papers, PapersQuery } from "../models/model";
import { mapToPapers } from "../models/mapper";
import type { PapersResponseDto } from "@/lib/api/api";

/**
 * usePapers - Hook for getting public papers
 * @param query - The query parameters for getting papers
 * @returns useQuery hook for getting papers with pagination data
 */
export const usePapers = (query: PapersQuery) => {
    return useQuery({
        queryKey: API_KEY_FACTORY().PAPERS.LIST(query),
        queryFn: async (): Promise<Papers> => {
            const response = await ApiClient.api.paperControllerFindAll(query);
            const papersResponse: PapersResponseDto = response.data;
            return mapToPapers(papersResponse);
        },
    });
};
