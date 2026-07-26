import { DatesUtils } from "@/lib/utils/dates";

/**
 * hasDisplayValue - Whether a string field has a meaningful value to show
 * Treats null/empty and the literal strings "undefined" / "null" as empty
 * @param value - Optional string value
 * @returns True when the value should be displayed
 */
export const hasDisplayValue = (
    value: string | null | undefined
): value is string => {
    if (value == null) return false;
    const trimmed = value.trim();
    if (!trimmed) return false;
    const normalized = trimmed.toLowerCase();
    return normalized !== "undefined" && normalized !== "null";
};

/**
 * formatOptionalText - Display helper for optional paper text fields
 * @param value - Optional string value
 * @param fallback - Fallback label when empty (default: "None")
 * @returns Display string
 */
export const formatOptionalText = (
    value: string | null | undefined,
    fallback: string = "None"
): string => {
    return hasDisplayValue(value) ? value.trim() : fallback;
};

/**
 * formatAuthors - Join paper authors for display
 * @param authors - Author name list
 * @returns Formatted authors string
 */
export const formatAuthors = (authors: string[]): string => {
    const cleaned = (authors || []).filter((author) =>
        hasDisplayValue(author)
    );
    if (cleaned.length === 0) return "None";
    if (cleaned.length === 1) return cleaned[0];
    if (cleaned.length === 2) return `${cleaned[0]} & ${cleaned[1]}`;
    return `${cleaned[0]} et al.`;
};

/**
 * formatTimeSpent - Format total minutes for paper tracking display
 * @param minutes - Total minutes spent
 * @returns Compact duration string
 */
export const formatTimeSpent = (minutes: number): string => {
    const { value, unit } = DatesUtils.formatDuration(minutes);
    return `${value} ${unit}`;
};
