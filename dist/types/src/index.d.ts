import { versionInfo } from "@mercuryworkshop/rhodiumPX";
export { versionInfo };
export { ManagedPlugin } from "@mercuryworkshop/rhodiumPX-controller";
export { HttpCachePlugin, CACHE_NAME, type HttpCachePluginOptions, } from "./http-cache-plugin";
export { UrlWatcherPlugin, type UrlWatcherOptions } from "./url-watcher";
export { CatchEscapedLinksPlugin } from "./catch-escaped-links";
export { setupAlwaysLastBubble, type AddAlwaysLastEventListener, } from "./alwaysLastBubble";
export { EventHandlerPlugin, type EventHandlerPluginOptions, } from "./event-handler-plugin";
export { LinkHandlerPlugin, type LinkHandlerPluginOptions, } from "./link-handler-plugin";
/** Returns the global rhodiumPX bundle loaded via script tag or IIFE. */
export declare function getrhodiumPX(): typeof import("@mercuryworkshop/rhodiumPX");
/** rhodiumPX build metadata from the loaded core bundle. */
export declare function getVersionInfo(): rhodiumPXVersionInfo;
