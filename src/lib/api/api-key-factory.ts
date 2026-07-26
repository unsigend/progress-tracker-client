// Api Key Factory
import type { CoursesQuery } from "@/features/courses/api/courses/models/model";
import type { UserCourseQuery } from "@/features/courses/api/user-courses/model/model";
import type { BookQuery } from "@/features/reading/api/books/models/model";
import type { UserBookQuery } from "@/features/reading/api/user-books/model/model";
import type { PapersQuery } from "@/features/papers/api/papers/models/model";
import type { UserPaperQuery } from "@/features/papers/api/user-papers/model/model";
import { DatesUtils } from "@/lib/utils/dates";

const RESOURCES_KEYS = {
    USERS: "users",
    BOOKS: "books",
    USER_BOOKS: "user-books",
    READING_RECORDINGS: "reading-recordings",
    STATISTICS: "statistics",
    COURSES: "courses",
    USER_COURSES: "user-courses",
    COURSE_RECORDINGS: "course-recordings",
    PAPERS: "papers",
    USER_PAPERS: "user-papers",
};

/**
 * Api Key Factory for the application
 */
export const API_KEY_FACTORY = () => {
    return {
        USERS: {
            ALL: () => {
                return [RESOURCES_KEYS.USERS, "all"];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.USERS, "detail", id];
            },
            ME: () => {
                return [RESOURCES_KEYS.USERS, "me"];
            },
        },
        BOOKS: {
            RANDOM: () => {
                // Cache based on the today's date, will invalidate in the next day
                return [
                    RESOURCES_KEYS.BOOKS,
                    "random",
                    DatesUtils.getTodayDateString(),
                ];
            },
            LIST: (query: BookQuery) => {
                return [RESOURCES_KEYS.BOOKS, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.BOOKS, "detail", id];
            },
        },
        USER_BOOKS: {
            LIST: (query: UserBookQuery) => {
                return [RESOURCES_KEYS.USER_BOOKS, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.USER_BOOKS, "detail", id];
            },
        },
        READING_RECORDINGS: {
            LIST: (
                userBookId: string,
                query?: {
                    page: number;
                    limit: number;
                    sort?: string;
                    order?: "asc" | "desc";
                }
            ) => {
                return [RESOURCES_KEYS.READING_RECORDINGS, userBookId, query];
            },
        },
        COURSE_RECORDINGS: {
            LIST: (userCourseId: string, page?: number) => {
                return [
                    RESOURCES_KEYS.COURSE_RECORDINGS,
                    userCourseId,
                    page ?? 1,
                ];
            },
        },
        COURSES: {
            MY_COURSES: (isPrivate: boolean) => {
                return [RESOURCES_KEYS.COURSES, "my-courses", isPrivate];
            },
            LIST: (query: CoursesQuery) => {
                return [RESOURCES_KEYS.COURSES, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.COURSES, "detail", id];
            },
        },
        USER_COURSES: {
            LIST: (query: UserCourseQuery) => {
                return [RESOURCES_KEYS.USER_COURSES, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.USER_COURSES, "detail", id];
            },
        },
        PAPERS: {
            MY_PAPERS: (isPrivate: boolean) => {
                return [RESOURCES_KEYS.PAPERS, "my-papers", isPrivate];
            },
            LIST: (query: PapersQuery) => {
                return [RESOURCES_KEYS.PAPERS, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.PAPERS, "detail", id];
            },
            CATEGORIES: () => {
                return [RESOURCES_KEYS.PAPERS, "categories"];
            },
        },
        USER_PAPERS: {
            LIST: (query: UserPaperQuery) => {
                return [RESOURCES_KEYS.USER_PAPERS, "all", query];
            },
            DETAIL: (id: string) => {
                return [RESOURCES_KEYS.USER_PAPERS, "detail", id];
            },
        },
        STATISTICS: {
            READING: {
                TODAY: () => {
                    return [RESOURCES_KEYS.STATISTICS, "reading", "today"];
                },
                RANGE: (startDate: string, endDate: string) => {
                    return [
                        RESOURCES_KEYS.STATISTICS,
                        "reading",
                        "range",
                        startDate,
                        endDate,
                    ];
                },
            },
            COURSE_RECORDING: {
                DETAIL: (userCourseId: string) => {
                    return [
                        RESOURCES_KEYS.STATISTICS,
                        "course-recording",
                        "detail",
                        userCourseId,
                    ];
                },
            },
        },
    };
};
