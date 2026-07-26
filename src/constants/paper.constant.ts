// Paper Constants

export const PAPER_CONSTANTS = {
    PAPER: {
        DEFAULT_PAGE: 1 as const,
        DEFAULT_LIMIT: 12 as const,
        DEFAULT_SORT: "createdAt" as const,
        DEFAULT_ORDER: "desc" as const,
        DEFAULT_VALUE: "" as const,
        CATEGORIES_MAX_LENGTH: 3 as const,
        PREDEFINED_CATEGORIES: [
            "Systems",
            "Programming Languages",
            "Artificial Intelligence",
            "Machine Learning",
            "Computer Architecture",
            "Operating Systems",
            "Databases",
            "Networking",
            "Security",
            "Algorithms",
            "Human-Computer Interaction",
            "Software Engineering",
            "Theory",
            "Graphics",
            "Natural Language Processing",
        ],
    },
    USER_PAPER: {
        DEFAULT_PAGE: 1 as const,
        DEFAULT_LIMIT: 10 as const,
        DEFAULT_SORT: "updatedAt" as const,
        DEFAULT_ORDER: "desc" as const,
        MAXIMUM_TRACKED_PAPERS: 10 as const,
    },
};
