import metadata from "./template/boxjs.panel.dev.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { devArgs } from "./arguments-builder.full.config.ts";

export default defineConfig({
	output: {
		preferencePanes: [{ path: "./dist/DualSubs.YouTube.dev.PreferencePanes.json", scope: "@DualSubs.YouTube.Settings", app: { ...metadata, id: "DualSubs.YouTube" } }],
		surge: {
			path: "./dist/DualSubs.YouTube.dev.sgmodule",
			template: "./template/surge.dev.handlebars",
			transformEgern: {
				path: "./dist/DualSubs.YouTube.dev.yaml"
			}
		},
		loon: {
			path: "./dist/DualSubs.YouTube.dev.plugin",
			template: "./template/loon.dev.handlebars"
		},
		customItems: [
			{
				path: "./dist/DualSubs.YouTube.dev.snippet",
				template: "./template/quantumultx.dev.handlebars"
			},
			{
				path: "./dist/DualSubs.YouTube.dev.stoverride",
				template: "./template/stash.dev.handlebars"
			}
		],
		boxjs: {
			path: "./dist/DualSubs.YouTube.dev.boxjs.json",
			scope: "@DualSubs.YouTube.Settings"
		}
	},
	args: devArgs,
});
