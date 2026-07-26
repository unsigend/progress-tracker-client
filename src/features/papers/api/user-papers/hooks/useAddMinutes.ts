import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/lib/api/api-client";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import { mapToUserPaper } from "../model/mapper";
import type { UserPaperWithPaper } from "../model/model";
import type { AddMinutesRequestDto, UserPaperResponseDto } from "@/lib/api/api";
import type { AxiosError } from "axios";
import type { IErrorResponse } from "@/entities/common/models/error";
import { toast } from "sonner";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";

/**
 * useAddMinutes - Hook for adding minutes to a user paper
 * @param userPaperId - The user paper id
 * @returns useMutation hook for adding minutes
 */
export const useAddMinutes = (userPaperId: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (minutes: number): Promise<UserPaperWithPaper> => {
            const data: AddMinutesRequestDto = { minutes };
            const response = await ApiClient.api.userPaperControllerAddMinutes(
                userPaperId,
                data
            );
            const userPaperResponse: UserPaperResponseDto = response.data;
            return mapToUserPaper(userPaperResponse);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().USER_PAPERS.DETAIL(userPaperId),
            });
            queryClient.invalidateQueries({
                queryKey: API_KEY_FACTORY().USER_PAPERS.LIST({
                    field: "status",
                    value: "IN_PROGRESS",
                    sort: PAPER_CONSTANTS.USER_PAPER.DEFAULT_SORT,
                    order: PAPER_CONSTANTS.USER_PAPER.DEFAULT_ORDER,
                    page: PAPER_CONSTANTS.USER_PAPER.DEFAULT_PAGE,
                    limit: PAPER_CONSTANTS.USER_PAPER.MAXIMUM_TRACKED_PAPERS,
                }),
            });
        },
        onError: (error: AxiosError<IErrorResponse>) => {
            const errorModel: IErrorResponse = error.response
                ?.data as IErrorResponse;
            toast.error(errorModel.message);
        },
    });
};
