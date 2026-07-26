import { useParams } from "react-router";
import { PaperForm } from "@/features/papers/components/papers/PaperForm";
import { NotFoundPage } from "@/pages/not-found";

/**
 * PaperEditPage - The page for editing a paper
 * @returns PaperEditPage component
 */
export const PaperEditPage = () => {
    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <NotFoundPage />;
    }

    return <PaperForm mode="edit" paperId={id} />;
};
