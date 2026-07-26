import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { Paper, PaperCreate } from "../models/model";
import { mapToPaper } from "../models/mapper";
import type { PaperResponseDto } from "@/lib/api/api";
import type { AxiosError } from "axios";
import type { IErrorResponse } from "@/entities/common/models/error";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";
import { toast } from "sonner";

/**
 * useCreatePaper - Hook for creating a paper with a required PDF upload
 * @returns useMutation hook for creating a paper
 */
export const useCreatePaper = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (paper: PaperCreate): Promise<Paper> => {
            const response = await ApiClient.api.paperControllerCreate({
                title: paper.title,
                authors: paper.authors,
                year: paper.year,
                ...(paper.abstract ? { abstract: paper.abstract } : {}),
                categories: paper.categories,
                isPublic: paper.isPublic,
                paperFile: paper.paperFile,
            });
            const paperResponse: PaperResponseDto = response.data;
            return mapToPaper(paperResponse);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.LIST({
                    page: PAPER_CONSTANTS.PAPER.DEFAULT_PAGE,
                    limit: PAPER_CONSTANTS.PAPER.DEFAULT_LIMIT,
                    sort: PAPER_CONSTANTS.PAPER.DEFAULT_SORT,
                    order: PAPER_CONSTANTS.PAPER.DEFAULT_ORDER,
                    value: PAPER_CONSTANTS.PAPER.DEFAULT_VALUE,
                }),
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
