import metadata from "./template/boxjs.panel.json" with { type: "json" };
import { defineConfig } from "@nsnanocat/arguments-builder";
import { moduleArgs, output } from "./arguments-builder.full.config.ts";

export default defineConfig({ output: { ...output, preferencePanes: [{ path: "./dist/DualSubs.YouTube.PreferencePanes.json", scope: "@DualSubs.YouTube.Settings", app: { ...metadata, id: "DualSubs.YouTube" } }] }, args: moduleArgs });
