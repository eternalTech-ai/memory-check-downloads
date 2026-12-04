/** Public website helper. No credentials; the catalog is promoted after release QA. */
export const CATALOG_URL = "https://raw.githubusercontent.com/eternalTech-ai/memory-check-downloads/main/downloads/current.json";
export const RELEASES_URL = "https://github.com/eternalTech-ai/memory-check-downloads/releases";
const ROOT = "https://github.com/eternalTech-ai/memory-check-downloads/releases/download/";
const PACKAGES = {
  windows: { suffix: "_x64-setup.exe", label: "Windows x64" },
  macArm: { suffix: "_apple-silicon.pkg", label: "Mac · Apple Silicon" },
  macIntel: { suffix: "_intel.pkg", label: "Mac · Intel" },
};

export function resolveCatalog(catalog) {
  const tagVersion = /^v(\d+\.\d+\.\d+)(?:-(?:preview|beta|rc)\.\d+)?$/.exec(catalog?.tag ?? "")?.[1];
  if (!catalog || !/^\d+\.\d+\.\d+$/.test(catalog.version) ||
      tagVersion !== catalog.version || !Array.isArray(catalog.assets)) {
    throw new Error("Download catalog is unavailable.");
  }
  const packages = Object.fromEntries(Object.entries(PACKAGES).map(([id, definition]) => {
    const matches = catalog.assets.filter(asset => typeof asset.name === "string" && asset.name.endsWith(definition.suffix));
    if (matches.length !== 1) throw new Error("A platform package is missing or ambiguous.");
    const asset = matches[0];
    const url = new URL(asset.url);
    if (!/^[a-f0-9]{64}$/.test(asset.sha256) || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 ||
        !asset.name.includes(`_${catalog.version}_`) || asset.name.includes("/") || asset.name.includes("\\") ||
        url.username || url.password || url.search || url.hash ||
        url.href !== ROOT + encodeURIComponent(catalog.tag) + "/" + encodeURIComponent(asset.name)) {
      throw new Error("The download catalog contains an invalid package.");
    }
    return [id, { ...asset, label: definition.label }];
  }));
  return { version: catalog.version, preview: catalog.prerelease === true, osSigned: catalog.os_signed === true, packages };
}

/** Host the helper on your site and call after rendering the example's markup. */
export async function connectDownloads(root, fetcher = globalThis.fetch) {
  const status = root.querySelector("[data-memory-check-version]");
  try {
    const response = await fetcher(CATALOG_URL, { cache: "no-cache", credentials: "omit" });
    if (!response.ok) throw new Error("Download catalog could not be fetched.");
    const catalog = resolveCatalog(await response.json());
    // Validate the entire catalog before changing any button.
    for (const [id, asset] of Object.entries(catalog.packages)) {
      for (const button of root.querySelectorAll(`[data-memory-check-download="${id}"]`)) {
        button.href = asset.url;
        button.textContent = `Download for ${asset.label}`;
        button.dataset.version = catalog.version;
        button.dataset.sha256 = asset.sha256;
      }
    }
    if (status) status.textContent = `Memory Check ${catalog.version}${catalog.preview ? " · Preview" : ""}${catalog.osSigned ? "" : " · OS signing pending"}`;
    return catalog;
  } catch (error) {
    // Ordinary release-page links remain usable when offline/CDN/CORS fails.
    if (status) status.textContent = "Open the download page for the available installers.";
    return null;
  }
}
