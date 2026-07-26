import { useParams } from "react-router";
import { UserPaperDetail } from "@/features/papers/components/user-papers/UserPaperDetail";
import { NotFoundPage } from "@/pages/not-found";

/**
 * UserPaperDetailPage - The page for tracked paper details
 * @returns UserPaperDetailPage component
 */
export const UserPaperDetailPage = () => {
    const { id } = useParams<{ id: string }>();

    if (!id) {
        return <NotFoundPage />;
    }

    return (
        <div className="mx-auto max-w-screen-2xl p-4 sm:p-6 lg:p-8 flex justify-center">
            <UserPaperDetail userPaperId={id} />
        </div>
    );
};
