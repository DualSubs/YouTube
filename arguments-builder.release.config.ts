import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		surge: {
			path: "./dist/DualSubs.YouTube.sgmodule",
			transformEgern: {
				path: "./dist/DualSubs.YouTube.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.YouTube.lpx"
		},
		customItems: [
			{
				path: "./dist/DualSubs.YouTube.snippet",
				template: "./template/quantumultx.handlebars"
			},
			{
				path: "./dist/DualSubs.YouTube.stoverride",
				template: "./template/stash.handlebars"
			}
		],
		boxjs: {
			path: "./dist/boxjs.settings.json",
			scope: "@DualSubs.YouTube.Settings"
		},
		preferencePanes: [{ path: "./dist/DualSubs.YouTube.PreferencePanes.json", scope: "@DualSubs.YouTube.Settings", app: metadata }],
	},
	args: moduleArgs,
});
