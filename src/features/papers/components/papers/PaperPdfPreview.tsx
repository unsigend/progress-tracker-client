import { useEffect, useRef, useState } from "react";
import {
    getDocument,
    GlobalWorkerOptions,
    type RenderTask,
} from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { FileText, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

GlobalWorkerOptions.workerSrc = pdfWorker;

/**
 * PaperPdfPreviewProps - Props for PaperPdfPreview
 */
interface PaperPdfPreviewProps {
    fileUrl: string;
    title?: string;
    className?: string;
}

/**
 * PaperPdfPreview - Renders the full first page of a PDF in a cover-like box.
 * Height follows the page aspect so one complete page is always visible.
 * Clicking opens the PDF in a new tab.
 */
export const PaperPdfPreview = ({
    fileUrl,
    title = "Paper PDF",
    className,
}: PaperPdfPreviewProps) => {
    const containerRef = useRef<HTMLAnchorElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        let renderTask: RenderTask | null = null;

        const renderFirstPage = async () => {
            if (!fileUrl || !canvasRef.current || !containerRef.current) return;

            setIsLoading(true);
            setHasError(false);

            try {
                const loadingTask = getDocument({
                    url: fileUrl,
                    withCredentials: false,
                });
                const pdf = await loadingTask.promise;
                if (cancelled) return;

                const page = await pdf.getPage(1);
                if (cancelled) return;

                const canvas = canvasRef.current;
                const context = canvas.getContext("2d");
                if (!context) {
                    setHasError(true);
                    setIsLoading(false);
                    return;
                }

                const containerWidth = Math.max(
                    containerRef.current.clientWidth || 384,
                    320
                );
                const unscaled = page.getViewport({ scale: 1 });
                // Fit full page width; render sharper than CSS pixels for clearer text
                const scale = (containerWidth / unscaled.width) * 1.35;
                const viewport = page.getViewport({ scale });

                const outputScale = window.devicePixelRatio || 1;
                canvas.width = Math.floor(viewport.width * outputScale);
                canvas.height = Math.floor(viewport.height * outputScale);
                canvas.style.width = `${containerWidth}px`;
                canvas.style.height = `${Math.floor(
                    (viewport.height / viewport.width) * containerWidth
                )}px`;

                context.setTransform(outputScale, 0, 0, outputScale, 0, 0);

                renderTask = page.render({
                    canvasContext: context,
                    viewport,
                    canvas,
                });
                await renderTask.promise;
                if (!cancelled) {
                    setIsLoading(false);
                }
            } catch {
                if (!cancelled) {
                    setHasError(true);
                    setIsLoading(false);
                }
            }
        };

        void renderFirstPage();

        return () => {
            cancelled = true;
            renderTask?.cancel();
        };
    }, [fileUrl]);

    return (
        <a
            ref={containerRef}
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open PDF: ${title}`}
            className={cn(
                "group relative block w-full shrink-0 self-start overflow-hidden rounded-sm border border-border bg-card shadow-lg",
                "transition-all duration-200 hover:scale-[1.02] hover:shadow-xl",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isLoading && !hasError && "aspect-[8.5/11]",
                className
            )}
        >
            <div className="absolute inset-y-0 left-0 z-10 w-1 bg-muted" />
            <div className="absolute inset-y-0 left-1 z-10 w-px bg-background/70" />

            <canvas
                ref={canvasRef}
                className={cn(
                    "block w-full bg-background",
                    (isLoading || hasError) && "opacity-0"
                )}
            />

            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-muted/40">
                    <Loader2 className="size-6 animate-spin text-muted-foreground" />
                </div>
            )}

            {hasError && !isLoading && (
                <div className="absolute inset-0 flex min-h-[28rem] flex-col items-center justify-center gap-2 bg-muted/30 px-3 text-center">
                    <FileText className="size-8 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                        Preview unavailable
                    </span>
                    <span className="text-[10px] text-muted-foreground/80">
                        Click to open PDF
                    </span>
                </div>
            )}

            {!isLoading && !hasError && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-2 py-2 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="text-[10px] font-medium text-white">
                        Open PDF
                    </span>
                </div>
            )}
        </a>
    );
};
