import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { Paper, PaperUpdate } from "../models/model";
import { mapToPaper } from "../models/mapper";
import type { PaperResponseDto } from "@/lib/api/api";
import type { AxiosError } from "axios";
import type { IErrorResponse } from "@/entities/common/models/error";
import { toast } from "sonner";

/**
 * useUpdatePaper - Hook for updating a paper and optionally replacing the PDF
 * @param id - The id of the paper to update
 * @returns useMutation hook for updating a paper
 */
export const useUpdatePaper = (id: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (paper: PaperUpdate): Promise<Paper> => {
            // Build a clean FormData body: omit undefined fields so the
            // client does not append "undefined", and only include paperFile
            // when a new PDF is selected. Always send isPublic (including false).
            const body: {
                title?: string;
                authors?: string[];
                year?: number;
                abstract?: string;
                categories?: string[];
                isPublic?: boolean;
                paperFile?: File;
            } = {};

            if (paper.title !== undefined) body.title = paper.title;
            if (paper.authors !== undefined) body.authors = paper.authors;
            if (paper.year !== undefined) body.year = paper.year;
            if (paper.abstract !== undefined) body.abstract = paper.abstract;
            if (paper.categories !== undefined) {
                body.categories = paper.categories;
            }
            if (paper.isPublic !== undefined) body.isPublic = paper.isPublic;
            if (paper.paperFile) body.paperFile = paper.paperFile;

            const response = await ApiClient.api.paperControllerUpdate(
                id,
                body
            );
            const paperResponse: PaperResponseDto = response.data;
            return mapToPaper(paperResponse);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.DETAIL(id),
            });
            // Invalidate all public library list queries (any search/page)
            queryClient.invalidateQueries({
                queryKey: ["papers", "all"],
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(true),
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(false),
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.CATEGORIES(),
            });
        },
        onError: (error: AxiosError<IErrorResponse>) => {
            const errorModel: IErrorResponse = error.response
                ?.data as IErrorResponse;
            toast.error(errorModel.message);
        },
    });
};
