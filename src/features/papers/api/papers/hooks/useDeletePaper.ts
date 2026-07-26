import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import type { IErrorResponse } from "@/entities/common/models/error";
import { toast } from "sonner";
import type { AxiosError } from "axios";

/**
 * useDeletePaper - Hook for deleting a paper
 * @param id - The id of the paper to delete
 * @returns useMutation hook for deleting a paper
 */
export const useDeletePaper = (id: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (): Promise<void> => {
            await ApiClient.api.paperControllerDelete(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.DETAIL(id),
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(true),
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(false),
            });
        },
        onError: (error: AxiosError<IErrorResponse>) => {
            const errorModel: IErrorResponse = error.response
                ?.data as IErrorResponse;
            toast.error(errorModel.message);
        },
    });
};
