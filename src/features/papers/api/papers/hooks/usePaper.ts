import { useQuery } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { Paper } from "../models/model";
import { mapToPaper } from "../models/mapper";
import type { PaperResponseDto } from "@/lib/api/api";

/**
 * usePaper - Hook for getting a paper by id
 * @param id - The paper id
 * @returns useQuery hook for getting a paper
 */
export const usePaper = (id: string) => {
    return useQuery({
        queryKey: API_KEY_FACTORY().PAPERS.DETAIL(id),
        queryFn: async (): Promise<Paper> => {
            const response = await ApiClient.api.paperControllerFindById(id);
            const paperResponse: PaperResponseDto = response.data;
            return mapToPaper(paperResponse);
        },
        enabled: !!id,
    });
};
