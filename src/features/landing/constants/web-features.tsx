import {
    BookOpen,
    BarChart3,
    Github,
    Target,
    Calendar,
    FileText,
    type LucideIcon,
} from "lucide-react";

/**
 * WebFeature - Interface for web feature data
 */
export interface WebFeature {
    icon: LucideIcon;
    title: string;
    paragraph: string;
}

/**
 * webFeatures - The data for the web features
 */
export const webFeatures: WebFeature[] = [
    {
        icon: BookOpen,
        title: "Multi-Domain Progress Tracking",
        paragraph:
            "Track reading, courses, and technical papers in one unified dashboard with daily achievement monitoring.",
    },
    {
        icon: BarChart3,
        title: "Smart Analytics & Insights",
        paragraph:
            "Get detailed analytics on your progress patterns and productivity trends with interactive charts.",
    },
    {
        icon: Calendar,
        title: "Daily Progress Recording",
        paragraph:
            "Simple daily logging for pages, study sessions, and notes — with minimal friction.",
    },
    {
        icon: Target,
        title: "Goal-Oriented Tracking",
        paragraph:
            "Set specific goals and break down large objectives into manageable daily targets.",
    },
    {
        icon: FileText,
        title: "Paper Library",
        paragraph:
            "Build a personal library of research and technical papers and track time spent on each one.",
    },
    {
        icon: Github,
        title: "Open Source Community",
        paragraph:
            "Built in the open. Contribute, request features, and benefit from community improvements.",
    },
];
