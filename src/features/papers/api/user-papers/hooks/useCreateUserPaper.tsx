import { useMutation, useQueryClient } from "@tanstack/react-query";
import { mapToUserPaperBase } from "../model/mapper";
import type { UserPaper, UserPaperCreate } from "../model/model";
import { ApiClient } from "@/lib/api/api-client";
import type { UserPaperCreateRequestDto } from "@/lib/api/api";
import { toast } from "sonner";
import type { IErrorResponse } from "@/entities/common/models/error";
import type { AxiosError } from "axios";

/**
 * useCreateUserPaper - Hook for creating a user paper (start tracking)
 * @returns useMutation hook for creating a user paper
 */
export const useCreateUserPaper = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (userPaper: UserPaperCreate): Promise<UserPaper> => {
            const userPaperRequestDto: UserPaperCreateRequestDto = {
                paperId: userPaper.paperId,
            };
            const response = await ApiClient.api.userPaperControllerCreate(
                userPaperRequestDto
            );
            return mapToUserPaperBase(response.data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["user-papers"],
            });
        },
        onError: (error: AxiosError<IErrorResponse>) => {
            const errorModel: IErrorResponse = error.response
                ?.data as IErrorResponse;
            toast.error(errorModel.message);
        },
    });
};
