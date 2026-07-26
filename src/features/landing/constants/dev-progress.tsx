/**
 * DevProgressData - Versioned development progress entry.
 * `id` mirrors the version key and is used as a stable React key (not shown in UI).
 */
export interface DevProgressData {
    id: string;
    version: string;
    title: string;
    desc: string;
    status: "completed" | "coming-soon";
    publishDate: string;
}

/**
 * Versioning notes derived from git history:
 * - Pre-1.0.0 feature work uses `meta-x.y.z` tags.
 * - `v1.0.0` marks the official baseline after Role-based Access Control (2025-11-04).
 * - Minor bumps = new tracker / major feature surface.
 * - Patch bumps = fixes and smaller enhancements.
 *
 * Ordered newest → oldest for the About timeline.
 */
export const devProgressData: DevProgressData[] = [
    {
        id: "1.3.0",
        version: "v1.3.0",
        title: "Paper Tracking & Dashboard Home Rebuild",
        desc: "Ship the Papers tracker (library, private papers, PDF preview, time logging) alongside landing showcase polish and a rebuilt dashboard home with Reading, Courses, and Papers entry points.",
        status: "completed",
        publishDate: "July 26, 2026",
    },
    {
        id: "1.2.2",
        version: "v1.2.2",
        title: "Auth Session Recovery",
        desc: "Add an ApiClient response interceptor that handles 401 responses and redirects expired sessions back to login.",
        status: "completed",
        publishDate: "May 25, 2026",
    },
    {
        id: "1.2.1",
        version: "v1.2.1",
        title: "User Book Status Control",
        desc: "Allow marking an in-progress book as complete and returning a completed book to in-progress from the reading tracker.",
        status: "completed",
        publishDate: "January 22, 2026",
    },
    {
        id: "1.2.0",
        version: "v1.2.0",
        title: "Browse Courses by University",
        desc: "Add university browsing and quick actions on the courses home, with responsive fixes for course and recording lists.",
        status: "completed",
        publishDate: "January 8, 2026",
    },
    {
        id: "1.1.2",
        version: "v1.1.2",
        title: "Recording List View Modes",
        desc: "Enhance the recording list with a view-mode toggle for denser browsing of reading history.",
        status: "completed",
        publishDate: "December 31, 2025",
    },
    {
        id: "1.1.1",
        version: "v1.1.1",
        title: "Reading Recordings Pagination Patch",
        desc: "Patch release: add pagination support for reading recordings and stabilize list identity handling.",
        status: "completed",
        publishDate: "December 26, 2025",
    },
    {
        id: "1.1.0",
        version: "v1.1.0",
        title: "Courses Progress Tracking",
        desc: "Introduce the Courses module: course library, private courses, user-course tracking, minute logging, and daily recording views.",
        status: "completed",
        publishDate: "November 16, 2025",
    },
    {
        id: "1.0.0",
        version: "v1.0.0",
        title: "Role-based Access Control",
        desc: "Official 1.0 baseline. Implement RBAC and permission rules to protect sensitive library endpoints and resources with policy-based access control.",
        status: "completed",
        publishDate: "November 4, 2025",
    },
    {
        id: "meta-0.8.0",
        version: "meta-0.8.0",
        title: "Hexagonal Backend Rebuild",
        desc: "Rebuild the backend with Hexagonal Architecture and DDD-oriented module boundaries to improve scalability and maintainability.",
        status: "completed",
        publishDate: "October 25, 2025",
    },
    {
        id: "meta-0.7.0",
        version: "meta-0.7.0",
        title: "Production Deployment",
        desc: "Deploy Progress Tracker across production platforms, wire analytics/SEO, and stabilize routing for hosted environments.",
        status: "completed",
        publishDate: "October 15, 2025",
    },
    {
        id: "meta-0.6.0",
        version: "meta-0.6.0",
        title: "Email Verification & Password Reset",
        desc: "Add email-based verification codes for account recovery and password reset with secure frontend flows.",
        status: "completed",
        publishDate: "October 14, 2025",
    },
    {
        id: "meta-0.5.0",
        version: "meta-0.5.0",
        title: "Image Compression",
        desc: "Automatically compress and optimize uploaded images to reduce payload size while preserving visual quality.",
        status: "completed",
        publishDate: "October 13, 2025",
    },
    {
        id: "meta-0.4.0",
        version: "meta-0.4.0",
        title: "Reading Progress Tracking",
        desc: "Track daily and monthly reading progress with page/minute recordings, in-progress and completed books, and reading statistics.",
        status: "completed",
        publishDate: "October 10, 2025",
    },
    {
        id: "meta-0.3.0",
        version: "meta-0.3.0",
        title: "AWS S3 Cloud Storage",
        desc: "Integrate Amazon S3 for secure cloud storage of uploaded covers and media assets.",
        status: "completed",
        publishDate: "September 29, 2025",
    },
    {
        id: "meta-0.2.0",
        version: "meta-0.2.0",
        title: "Books Library",
        desc: "Ship the shared book catalog with search, sort, pagination, and library browsing foundations.",
        status: "completed",
        publishDate: "September 28, 2025",
    },
    {
        id: "meta-0.1.0",
        version: "meta-0.1.0",
        title: "OAuth Authentication",
        desc: "Add GitHub and Google OAuth so users can sign in securely without a local-only password flow.",
        status: "completed",
        publishDate: "September 25, 2025",
    },
    {
        id: "meta-0.0.1",
        version: "meta-0.0.1",
        title: "Client Foundation",
        desc: "Bootstrap the client app: landing shell, auth pages, dashboard sidebar, route protection, and early API wiring.",
        status: "completed",
        publishDate: "September 14, 2025",
    },
];
