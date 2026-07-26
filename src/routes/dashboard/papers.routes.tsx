import { Route } from "react-router";
import { ROUTES_CONSTANTS } from "@/constants/routes.constant";
import { PapersHomePage } from "@/pages/papers/home";
import { PaperNewPage } from "@/pages/papers/new";
import { PaperEditPage } from "@/pages/papers/edit";
import { PaperDetailPage } from "@/pages/papers/detail";
import { PaperListPage } from "@/pages/papers/list";
import { UserPaperDetailPage } from "@/pages/papers/user-papers/detail";
import { PaperRecordingNewPage } from "@/pages/papers/recordings/new";

/**
 * PapersRoutes - The routes for the papers module
 * @returns PapersRoutes component
 */
export const PapersRoutes = (
    <>
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().HOME()}
            element={<PapersHomePage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().HOME()}
            element={<PaperListPage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().DETAIL()}
            element={<PaperDetailPage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().NEW()}
            element={<PaperNewPage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().LIST().EDIT()}
            element={<PaperEditPage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().USER_PAPERS().DETAIL()}
            element={<UserPaperDetailPage />}
        />
        <Route
            path={ROUTES_CONSTANTS.DASHBOARD().PAPERS().RECORDINGS().NEW()}
            element={<PaperRecordingNewPage />}
        />
    </>
);
