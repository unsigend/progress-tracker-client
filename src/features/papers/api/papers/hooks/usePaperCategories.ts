import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { PaperCategoriesResponseDto } from "@/lib/api/api";
import type { PaperCategory } from "../models/model";
import { mapToPaperCategory } from "../models/mapper";

/**
 * usePaperCategories - Hook for fetching paper categories from the backend
 * @returns useQuery hook for paper categories
 */
export const usePaperCategories = () => {
    return useQuery({
        queryKey: API_KEY_FACTORY().PAPERS.CATEGORIES(),
        queryFn: async (): Promise<PaperCategory[]> => {
            const response =
                await ApiClient.api.paperControllerFindCategories();
            const data: PaperCategoriesResponseDto = response.data;
            return (data.categories || []).map(mapToPaperCategory);
        },
    });
};
