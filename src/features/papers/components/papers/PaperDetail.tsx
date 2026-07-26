import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ExternalLink, Loader2 } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { DeleteDialog } from "@/components/common/DeleteDialog";
import { PaperPdfPreview } from "@/features/papers/components/papers/PaperPdfPreview";
import { usePaper } from "@/features/papers/api/papers/hooks/usePaper";
import { useDeletePaper } from "@/features/papers/api/papers/hooks/useDeletePaper";
import { useCreateUserPaper } from "@/features/papers/api/user-papers/hooks/useCreateUserPaper";
import { useMe } from "@/entities/users/hooks/useMe";
import { UserRole } from "@/entities/users/models/model";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import {
    formatAuthors,
    formatOptionalText,
} from "@/features/papers/lib/format";

/**
 * PaperDetailProps - Interface for PaperDetail component props
 */
interface PaperDetailProps {
    paperId: string;
}

/**
 * PaperDetail - Smart component for displaying paper details
 * @param props - The props for the PaperDetail component
 * @returns PaperDetail component
 */
export const PaperDetail = ({ paperId }: PaperDetailProps) => {
    const navigate = useNavigate();
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    const { data: paper, isLoading } = usePaper(paperId);
    const { mutate: createUserPaper } = useCreateUserPaper();
    const { data: currentUser } = useMe();
    const { mutate: deletePaper } = useDeletePaper(paperId);

    const hasPermission =
        !!paper &&
        !!currentUser &&
        (paper.createdById === currentUser.id ||
            currentUser.role === UserRole.ADMIN);

    const handleAddClick = () => {
        createUserPaper(
            { paperId },
            {
                onSuccess: () => {
                    toast.success("Paper added to your tracking list");
                    navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME());
                },
            }
        );
    };

    const handleEditClick = () => {
        navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().EDIT(paperId));
    };

    const handleDeleteConfirm = () => {
        deletePaper(undefined, {
            onSuccess: () => {
                toast.success("Paper deleted successfully");
                navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().HOME());
            },
        });
    };

    return (
        <div className="w-full max-w-7xl">
            <Card className="border-border/50 shadow-sm">
                <CardContent className="p-8 sm:p-10 md:p-12 lg:p-14">
                    <div className="mb-8 flex justify-between items-center">
                        <BackButton onClick={() => navigate(-1)} />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                    Actions
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={handleAddClick}>
                                    Track
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={handleEditClick}
                                    disabled={!hasPermission}
                                >
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => setShowDeleteDialog(true)}
                                    disabled={!hasPermission}
                                >
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center items-center py-16">
                            <Loader2 className="size-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : paper ? (
                        <div className="mt-4 flex flex-col gap-10 lg:flex-row lg:gap-14">
                            <div className="min-w-0 flex-1 space-y-6">
                                <div className="space-y-3">
                                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight tracking-tight">
                                        {paper.title}
                                    </h1>
                                    <p className="text-base sm:text-lg text-muted-foreground">
                                        {formatAuthors(paper.authors)}
                                        <span className="mx-2">·</span>
                                        {paper.year}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge
                                        variant="secondary"
                                        className="font-normal"
                                    >
                                        {paper.isPublic ? "Public" : "Private"}
                                    </Badge>
                                    {paper.categories.map((category) => (
                                        <Badge
                                            key={category}
                                            variant="outline"
                                            className="font-normal"
                                        >
                                            {category}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="space-y-2 pt-2">
                                    <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                                        Abstract
                                    </h2>
                                    <p className="text-sm sm:text-base text-foreground leading-relaxed whitespace-pre-wrap">
                                        {formatOptionalText(paper.abstract)}
                                    </p>
                                </div>

                                {paper.fileUrl && (
                                    <div className="pt-2">
                                        <a
                                            href={paper.fileUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:underline"
                                        >
                                            <ExternalLink className="size-4" />
                                            Open PDF
                                        </a>
                                    </div>
                                )}
                            </div>

                            {paper.fileUrl && (
                                <div className="flex w-full justify-start lg:w-[24rem] lg:shrink-0 lg:justify-end xl:w-[28rem]">
                                    <PaperPdfPreview
                                        fileUrl={paper.fileUrl}
                                        title={paper.title}
                                        className="aspect-[8.5/11] h-auto w-full max-w-md lg:max-w-none"
                                    />
                                </div>
                            )}
                        </div>
                    ) : null}
                </CardContent>
            </Card>

            <DeleteDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
                title="Delete Paper"
                description="Are you sure you want to delete this paper? This action cannot be undone."
                onConfirm={handleDeleteConfirm}
            />
        </div>
    );
};
