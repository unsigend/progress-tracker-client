import type { IErrorResponse } from "@/entities/common/models/error";
import { ApiClient } from "@/lib/api/api-client";
import { HttpStatusCode } from "axios";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import { PAPER_CONSTANTS } from "@/constants/paper.constant";

/**
 * useUnmarkUserPaperComplete - Hook for unmarking a user paper as complete
 * @returns unmarkAsComplete function
 */
export const useUnmarkUserPaperComplete = () => {
    const queryClient = useQueryClient();
    const unmarkAsComplete = async (userPaperId: string): Promise<void> => {
        const response = await ApiClient.api.userPaperControllerUnmarkComplete(
            userPaperId
        );
        if (response.status !== HttpStatusCode.Ok) {
            const errorModel: IErrorResponse =
                response.data as unknown as IErrorResponse;
            toast.error(errorModel.message);
        }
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
        queryClient.invalidateQueries({
            queryKey: API_KEY_FACTORY().USER_PAPERS.LIST({
                field: "status",
                value: "COMPLETED",
                sort: PAPER_CONSTANTS.USER_PAPER.DEFAULT_SORT,
                order: PAPER_CONSTANTS.USER_PAPER.DEFAULT_ORDER,
                page: PAPER_CONSTANTS.USER_PAPER.DEFAULT_PAGE,
                limit: PAPER_CONSTANTS.USER_PAPER.DEFAULT_LIMIT,
            }),
        });
    };
    return { unmarkAsComplete };
};
