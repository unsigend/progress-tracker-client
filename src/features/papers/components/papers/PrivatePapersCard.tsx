import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
    EmptyDescription,
} from "@/components/ui/empty";
import { Loader2, Lock, Globe, Plus } from "lucide-react";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import {
    useMyPapers,
    useMarkPaperAsPublic,
} from "@/features/papers/api";
import { formatAuthors } from "@/features/papers/lib/format";
import type { Paper } from "@/features/papers/api/papers/models/model";

/**
 * PrivatePaperItemProps - Props for a private paper row
 */
interface PrivatePaperItemProps {
    paper: Paper;
    onMarkAsPublic: (id: string) => void;
    onNavigate: (id: string) => void;
}

/**
 * PrivatePaperItem - Compact private paper row
 */
const PrivatePaperItem = ({
    paper,
    onMarkAsPublic,
    onNavigate,
}: PrivatePaperItemProps) => {
    return (
        <div
            className="group relative cursor-pointer rounded-lg border border-border/50 hover:border-border hover:bg-muted/30 transition-all duration-200 px-3 py-2.5"
            onClick={() => onNavigate(paper.id)}
        >
            <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                    e.stopPropagation();
                    onMarkAsPublic(paper.id);
                }}
                className="absolute top-1.5 right-1.5 h-7 w-7 opacity-50 hover:opacity-100"
                title="Mark as Public"
            >
                <Globe className="h-3.5 w-3.5" />
            </Button>

            <div className="pr-8 space-y-1">
                <h3 className="text-sm font-semibold leading-snug tracking-tight line-clamp-1">
                    {paper.title}
                </h3>
                <p className="text-xs text-muted-foreground truncate">
                    {formatAuthors(paper.authors)}
                    <span className="mx-1">·</span>
                    {paper.year}
                </p>
                {paper.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-0.5">
                        {paper.categories.slice(0, 2).map((category) => (
                            <Badge
                                key={category}
                                variant="secondary"
                                className="text-[10px] font-normal px-1.5 py-0 h-5"
                            >
                                {category}
                            </Badge>
                        ))}
                        {paper.categories.length > 2 && (
                            <span className="text-[10px] text-muted-foreground self-center">
                                +{paper.categories.length - 2}
                            </span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

/**
 * PrivatePapersCard - Smart component for displaying private papers
 * @returns PrivatePapersCard component
 */
export const PrivatePapersCard = () => {
    const navigate = useNavigate();
    const { data: papers, isLoading } = useMyPapers(true);
    const { markAsPublic } = useMarkPaperAsPublic();

    const handleMarkAsPublic = async (id: string) => {
        await markAsPublic(id);
        toast.success("Paper marked as public");
    };

    const handleNavigate = (id: string) => {
        navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().DETAIL(id));
    };

    const privatePapers = papers?.papers || [];

    return (
        <Card className="h-full min-h-[200px] flex flex-col">
            <CardHeader className="pb-3 pt-5">
                <CardTitle className="flex items-center justify-between text-lg font-semibold">
                    <span>Private Papers</span>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 cursor-pointer"
                        onClick={() =>
                            navigate(
                                ROUTES_CONSTANTS.DASHBOARD()
                                    .PAPERS()
                                    .LIST()
                                    .NEW()
                            )
                        }
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pb-5">
                {isLoading ? (
                    <div className="h-full min-h-[120px] flex items-center justify-center">
                        <Loader2 className="size-6 animate-spin text-muted-foreground" />
                    </div>
                ) : privatePapers.length > 0 ? (
                    <div className="space-y-2">
                        {privatePapers.map((paper) => (
                            <PrivatePaperItem
                                key={paper.id}
                                paper={paper}
                                onMarkAsPublic={handleMarkAsPublic}
                                onNavigate={handleNavigate}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="h-full min-h-[120px] flex items-center justify-center">
                        <Empty className="border-0 py-0">
                            <EmptyHeader>
                                <EmptyMedia variant="icon">
                                    <Lock className="size-4" />
                                </EmptyMedia>
                                <EmptyTitle className="text-base">
                                    No private papers
                                </EmptyTitle>
                                <EmptyDescription className="text-xs">
                                    Papers you create as private will appear
                                    here
                                </EmptyDescription>
                            </EmptyHeader>
                        </Empty>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
