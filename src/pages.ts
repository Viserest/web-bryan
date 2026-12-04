import { html } from "itty-router";
import { createRouterHtml } from "webutils/router";

import { X_OPTIONS } from "./index";
import { Element, tag } from "webutils";

export const router = createRouterHtml();

interface PageOptions {
	title?: string,
	url?: string,
}

function Page(options?: PageOptions, ...children: Element[]) {
	const title = [options?.title, "Bryan Cooper"].filter(Boolean).join(" | ");
	return html("<!DOCTYPE html>" + tag("html", {},
		tag("head", {},
			tag("title", {}, title),
			tag("meta", { "name": "url", "content": [X_OPTIONS.BASE_URL, options?.url].filter(Boolean).join("") }),
			tag("link", { "rel": "stylesheet", "href": "/css/normalize.css" }),
			tag("link", { "rel": "stylesheet", "href": "/css/skeleton.css" }),
			tag("link", { "rel": "stylesheet", "href": "/css/style.css" }),
		),
		tag("body", {},
			tag("div", { "id": "entry" },
			  tag("h1", {}, "Bryan Cooper"),
			  ...children,
			),
			tag("script", { "type": "module", "src": "/js/theme.browser.mjs" }),
		),
	));
}

router.get("/", (req, env, ctx) => {
	return Page({},
		tag("div", { "class": "row" },
		  tag("div", { "class": "one-half column" },
				tag("h3", {}, "Resume"),
			),
			tag("div", { "class": "one-half column" },
				tag("a", { "href": "/resume" },
					tag("img", { "src": "/images/resume" }),
				),
			),
		),
		tag("hr"),
		tag("div", { "class": "row" },
		  tag("div", { "class": "one-half column" },
					tag("h3", {}, "Cover Letter"),
			),
		  tag("div", { "class": "one-half column" },
				tag("a", { "href": "/cover-letter" },
					tag("img", { "src": "/images/cover-letter" }),
				),
			),
		),
		tag("hr"),
	);
});

router.get("/resume", (req, env, ctx) => {
	return Page({ title: "Resume", url: "/resume" },
		tag("img", { "src": "/images/resume" }),
	);
});

router.get("/cover-letter", (req, env, ctx) => {
	return Page({ title: "Cover Letter", url: "/cover-letter" },
		tag("img", { "src": "/images/cover-letter" }),
	);
});
