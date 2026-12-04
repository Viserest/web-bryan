
import { AutoRouter } from "itty-router";

import { router as pagesRouter } from "./pages";
import { router as apisRouter } from "./apis";

export const X_OPTIONS = {
	BASE_URL: "https://bryanpcooper.com",
	BASE_WWW_URL: "https://www.bryanpcooper.com",
}

const router = AutoRouter();
router.all("*", pagesRouter.fetch);
router.all("*", apisRouter.fetch);

export default {
	...router,
} satisfies ExportedHandler<Env>;
