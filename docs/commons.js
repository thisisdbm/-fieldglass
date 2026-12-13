"use strict";

const commonsEndpoint = "https://commons.wikimedia.org/w/api.php";

function commonsLink(value, ...hosts) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && hosts.includes(url.hostname) ? url.href : "";
  } catch {
    return "";
  }
}

function commonsText(value) {
  const template = document.createElement("template");
  template.innerHTML = value ?? "";
  return template.content.textContent.replace(/\s+/g, " ").trim();
}

async function searchCommons(query, continuation, tallOnly, signal) {
  const url = new URL(commonsEndpoint);
  const terms = query.replace(/[^\p{L}\p{N}\s'-]/gu, " ").trim() || "wildlife landscape";
  url.search = new URLSearchParams({
    action: "query", format: "json", formatversion: "2", origin: "*",
    generator: "search", gsrnamespace: "6", gsrlimit: "24", gsrsearch: terms + " filetype:bitmap",
    prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "480",
    iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl|Attribution|Restrictions",
    ...continuation,
  });
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Commons HTTP " + response.status);
  const data = await response.json();
  if (data.error) throw new Error(data.error.code);
  const pages = [...(data.query?.pages ?? [])].sort((a, b) => a.index - b.index);
  const items = pages.flatMap((page) => {
    const info = page.imageinfo?.[0];
    if (!info || !["image/jpeg", "image/png", "image/webp"].includes(info.mime)) return [];
    if (info.width < 1000 || info.height < 1300 || (tallOnly && info.width > info.height)) return [];
    const metadata = info.extmetadata ?? {};
    const license = commonsText(metadata.LicenseShortName?.value);
    if (!/^(?:CC BY(?:-SA)? \d\.\d|CC0|Public domain|PDM)$/i.test(license) || metadata.Restrictions?.value) return [];
    const source = commonsLink(info.descriptionurl, "commons.wikimedia.org");
    const thumbnail = commonsLink(info.thumburl, "upload.wikimedia.org", "thumb.wikimedia.org");
    const image = commonsLink(info.url, "upload.wikimedia.org");
    if (!source || !thumbnail || !image) return [];
    const creator = commonsText(metadata.Attribution?.value || metadata.Artist?.value);
    if (/^CC BY/i.test(license) && !creator) return [];
    return [{
      id: "commons-" + page.pageid,
      title: page.title.replace(/^File:/i, "").replace(/\.[^.]+$/, ""),
      category: "Online photo", color: "#30443b", tags: "commons photo",
      remote: { source, thumbnail, image, creator: creator || "Creator listed at source", license },
    }];
  });
  return { items, continuation: data.continue ?? null };
}
