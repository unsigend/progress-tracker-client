import { useParams } from "react-router";
import { PaperDetail } from "@/features/papers/components/papers/PaperDetail";
import { NotFoundPage } from "@/pages/not-found";

/**
 * PaperDetailPage - The page for paper details
 * @returns PaperDetailPage component
 */
export const PaperDetailPage = () => {
    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <NotFoundPage />;
    }

    return (
        <div className="mx-auto max-w-screen-2xl p-4 sm:p-6 lg:p-8 flex justify-center">
            <PaperDetail paperId={id} />
        </div>
    );
};
