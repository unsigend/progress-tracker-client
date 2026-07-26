import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { File, Loader2 } from "lucide-react";
import { BackButton } from "@/components/common/BackButton";
import { FileUpload } from "@/components/common/FileUpload";
import { CategorySelector } from "./CategorySelector";
import { useCreatePaper } from "@/features/papers/api/papers/hooks/useCreatePaper";
import { useUpdatePaper } from "@/features/papers/api/papers/hooks/useUpdatePaper";
import { usePaper } from "@/features/papers/api/papers/hooks/usePaper";
import { toast } from "sonner";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { TextUtils } from "@/lib/utils/text";
import type {
    PaperCreate,
    PaperUpdate,
} from "@/features/papers/api/papers/models/model";
import { hasDisplayValue } from "@/features/papers/lib/format";

/**
 * PaperFormProps - Interface for PaperForm component props
 */
interface PaperFormProps {
    mode: "create" | "edit";
    paperId?: string;
}

/**
 * parseAuthors - Parse comma-separated authors into a string array
 * @param value - Raw authors input
 * @returns Parsed authors
 */
const parseAuthors = (value: string): string[] => {
    return value
        .split(",")
        .map((author) => author.trim())
        .filter(Boolean);
};

/**
 * PaperForm - Smart component for creating or editing a paper
 * @param props - The props for the PaperForm component
 * @returns PaperForm component
 */
export const PaperForm = ({ mode, paperId }: PaperFormProps) => {
    const navigate = useNavigate();

    const { data: existingPaper, isLoading: isLoadingPaper } = usePaper(
        mode === "edit" && paperId ? paperId : ""
    );
    const { mutate: createPaper, isPending: isCreating } = useCreatePaper();
    const { mutate: updatePaper, isPending: isUpdating } = useUpdatePaper(
        paperId || ""
    );

    const [authorsInput, setAuthorsInput] = useState("");
    const [paperFile, setPaperFile] = useState<File | null>(null);
    const [formData, setFormData] = useState<
        Omit<PaperCreate, "paperFile"> | PaperUpdate
    >(
        mode === "create"
            ? {
                  title: "",
                  authors: [],
                  year: new Date().getFullYear(),
                  abstract: "",
                  categories: [],
                  isPublic: false,
              }
            : {
                  title: "",
                  authors: [],
                  year: new Date().getFullYear(),
                  abstract: "",
                  categories: [],
              }
    );

    useEffect(() => {
        if (mode === "edit" && existingPaper) {
            setFormData({
                title: existingPaper.title,
                authors: existingPaper.authors,
                year: existingPaper.year,
                abstract: hasDisplayValue(existingPaper.abstract)
                    ? existingPaper.abstract
                    : "",
                categories: existingPaper.categories || [],
                isPublic: existingPaper.isPublic,
            });
            setAuthorsInput(existingPaper.authors.join(", "));
        }
    }, [existingPaper, mode]);

    const handleFileUpload = async (file: File) => {
        if (
            file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")
        ) {
            toast.error("Only PDF files are supported");
            return;
        }
        setPaperFile(file);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const authors = parseAuthors(authorsInput);
        const title = formData.title?.trim() || "";
        const year = Number(formData.year);

        if (!title) {
            toast.error("Title is required");
            return;
        }
        if (authors.length === 0) {
            toast.error("At least one author is required");
            return;
        }
        if (!year || Number.isNaN(year) || year < 1000 || year > 3000) {
            toast.error("Enter a valid publication year");
            return;
        }
        if (mode === "create" && !paperFile) {
            toast.error("A PDF file is required");
            return;
        }

        const abstractText = formData.abstract?.trim() || "";

        if (mode === "create") {
            const payload: PaperCreate = {
                title,
                authors,
                year,
                abstract: abstractText || undefined,
                categories: formData.categories,
                isPublic: formData.isPublic,
                paperFile: paperFile!,
            };
            createPaper(payload, {
                onSuccess: () => {
                    toast.success("Paper created successfully");
                    navigate(ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME());
                },
            });
        } else {
            const payload: PaperUpdate = {
                title,
                authors,
                year,
                abstract: abstractText || undefined,
                categories: formData.categories,
                isPublic: formData.isPublic,
                paperFile: paperFile || undefined,
            };
            updatePaper(payload, {
                onSuccess: () => {
                    toast.success("Paper updated successfully");
                    navigate(
                        ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().HOME()
                    );
                },
            });
        }
    };

    const isPending = mode === "create" ? isCreating : isUpdating;
    const isLoading = mode === "edit" ? isLoadingPaper : false;

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
            <div className="w-full max-w-2xl">
                <Card className="min-h-[600px]">
                    <CardHeader>
                        <div className="flex items-center justify-start mb-4">
                            <BackButton onClick={() => navigate(-1)} />
                        </div>
                        <CardTitle className="text-2xl font-semibold text-foreground mb-2">
                            {mode === "create" ? "Add Paper" : "Edit Paper"}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                            {mode === "create"
                                ? "Add a technical paper with a PDF. Private papers stay in your collection until you make them public."
                                : "Update paper details and optionally replace the PDF. Only the creator or an admin can edit."}
                        </p>
                    </CardHeader>

                    <CardContent>
                        {isLoading ? (
                            <div className="flex justify-center py-16">
                                <Loader2 className="size-6 animate-spin" />
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Title</Label>
                                    <Input
                                        id="title"
                                        value={formData.title || ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                title: e.target.value,
                                            })
                                        }
                                        placeholder="Paper title"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="authors">Authors</Label>
                                    <Input
                                        id="authors"
                                        value={authorsInput}
                                        onChange={(e) =>
                                            setAuthorsInput(e.target.value)
                                        }
                                        placeholder="Comma-separated, e.g. Jeff Bonwick, Emery Berger"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Separate multiple authors with commas
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="year">Year</Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        value={formData.year ?? ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                year: Number(e.target.value),
                                            })
                                        }
                                        placeholder="1994"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="abstract">Abstract</Label>
                                    <Textarea
                                        id="abstract"
                                        value={formData.abstract || ""}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                abstract: e.target.value,
                                            })
                                        }
                                        placeholder="Optional paper abstract"
                                        className="min-h-28 resize-y"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Categories</Label>
                                    <CategorySelector
                                        selectedCategories={
                                            formData.categories || []
                                        }
                                        onCategoriesChange={(categories) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                categories,
                                            }))
                                        }
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>
                                        PDF File
                                        {mode === "create" ? (
                                            <span className="text-destructive">
                                                {" "}
                                                *
                                            </span>
                                        ) : (
                                            <span className="text-muted-foreground font-normal">
                                                {" "}
                                                (optional)
                                            </span>
                                        )}
                                    </Label>
                                    <FileUpload
                                        handleUpload={handleFileUpload}
                                        text={
                                            mode === "create"
                                                ? "Choose PDF"
                                                : "Replace PDF"
                                        }
                                        icon={<File className="w-4 h-4" />}
                                        acceptedFileTypes="application/pdf,.pdf"
                                        maxFileSizeMB={25}
                                        className="w-full"
                                    />
                                    {paperFile && (
                                        <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                                            <File className="w-4 h-4 text-muted-foreground shrink-0" />
                                            <span className="text-sm text-foreground truncate">
                                                {paperFile.name}
                                            </span>
                                            <span className="text-xs text-muted-foreground shrink-0">
                                                (
                                                {TextUtils.formatFileSize(
                                                    paperFile.size
                                                )}{" "}
                                                MB)
                                            </span>
                                        </div>
                                    )}
                                    {mode === "edit" &&
                                        !paperFile &&
                                        existingPaper?.fileUrl && (
                                            <p className="text-xs text-muted-foreground">
                                                Current PDF is kept unless you
                                                upload a replacement.
                                            </p>
                                        )}
                                    <p className="text-xs text-muted-foreground">
                                        Upload a PDF file (up to 25MB)
                                    </p>
                                </div>

                                <div className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3">
                                    <div className="space-y-0.5">
                                        <Label htmlFor="isPublic">
                                            Public library
                                        </Label>
                                        <p className="text-xs text-muted-foreground">
                                            Public papers appear in the shared
                                            library
                                        </p>
                                    </div>
                                    <Switch
                                        id="isPublic"
                                        checked={!!formData.isPublic}
                                        onCheckedChange={(checked) =>
                                            setFormData({
                                                ...formData,
                                                isPublic: checked,
                                            })
                                        }
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button type="submit" disabled={isPending}>
                                        {isPending && (
                                            <Loader2 className="size-4 mr-2 animate-spin" />
                                        )}
                                        {mode === "create"
                                            ? "Create Paper"
                                            : "Save Changes"}
                                    </Button>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
