import type { PaperResponseDto } from "@/lib/api/api";
import { ApiClient } from "@/lib/api/api-client";
import { mapToPaper } from "../models/mapper";
import type { Paper } from "../models/model";
import type { IErrorResponse } from "@/entities/common/models/error";
import { HttpStatusCode } from "axios";
import { toast } from "sonner";
import { API_KEY_FACTORY } from "@/lib/api/api-key-factory";
import { useQueryClient } from "@tanstack/react-query";

/**
 * useMarkPaperAsPublic - Hook for marking a paper as public
 * @returns markAsPublic function
 */
export const useMarkPaperAsPublic = () => {
    const queryClient = useQueryClient();
    const markAsPublic = async (id: string): Promise<Paper> => {
        const response = await ApiClient.api.paperControllerUpdate(id, {
            isPublic: true,
        });
        if (response.status !== HttpStatusCode.Ok) {
            const errorModel: IErrorResponse =
                response.data as unknown as IErrorResponse;
            toast.error(errorModel.message);
        }
        const paperResponse: PaperResponseDto = response.data;

        queryClient.invalidateQueries({
            queryKey: API_KEY_FACTORY().PAPERS.MY_PAPERS(true),
        });
        queryClient.invalidateQueries({
            queryKey: API_KEY_FACTORY().PAPERS.DETAIL(id),
        });
        queryClient.invalidateQueries({
            queryKey: ["papers"],
        });
        return mapToPaper(paperResponse);
    };

    return { markAsPublic };
};
