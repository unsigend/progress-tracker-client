/**
 * Static showcase data for landing page product previews.
 * No API calls — illustrative only.
 */

export interface ReadingShowcaseBook {
    title: string;
    author: string;
    currentPage: number;
    totalPages: number;
}

export interface CourseShowcaseItem {
    name: string;
    source: string;
    category: string;
    lectureMinutes: number;
    tutorialMinutes: number;
    otherMinutes: number;
}

export interface PaperShowcaseItem {
    title: string;
    author: string;
    year: string;
    category: string;
    minutesSpent: number;
}

export const readingShowcaseBooks: ReadingShowcaseBook[] = [
    {
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        currentPage: 312,
        totalPages: 590,
    },
    {
        title: "Clean Architecture",
        author: "Robert C. Martin",
        currentPage: 198,
        totalPages: 432,
    },
    {
        title: "The Pragmatic Programmer",
        author: "David Thomas",
        currentPage: 86,
        totalPages: 352,
    },
];

export const readingShowcaseStats = {
    pagesRead: 42,
    minutesSpent: 95,
};

export const courseShowcaseItems: CourseShowcaseItem[] = [
    {
        name: "Operating Systems",
        source: "MIT OpenCourseWare",
        category: "Computer Science",
        lectureMinutes: 420,
        tutorialMinutes: 180,
        otherMinutes: 90,
    },
    {
        name: "Deep Learning Specialization",
        source: "Coursera",
        category: "Machine Learning",
        lectureMinutes: 510,
        tutorialMinutes: 240,
        otherMinutes: 60,
    },
];

export const paperShowcaseItems: PaperShowcaseItem[] = [
    {
        title: "The Slab Allocator: An Object-Caching Kernel Memory Allocator",
        author: "Jeff Bonwick",
        year: "1994",
        category: "Systems",
        minutesSpent: 145,
    },
    {
        title: "DieHard: Probabilistic Memory Safety for Unsafe Languages",
        author: "Emery D. Berger & Benjamin G. Zorn",
        year: "2006",
        category: "Programming Languages",
        minutesSpent: 98,
    },
    {
        title: "Attention Is All You Need",
        author: "Ashish Vaswani et al.",
        year: "2017",
        category: "Artificial Intelligence",
        minutesSpent: 210,
    },
];

export const weeklyBarHeights = [35, 55, 40, 80, 60, 45, 70];
export const weeklyBarLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
