import { useEffect } from "react";
import { listingLabel } from "../data/listings/translations";
import { listingMetadata } from "../data/listings/metadata";

export default function ListingMetadata({ listing, lang = "en" }) {
  useEffect(() => {
    const metadata = listingMetadata(listing);
    const title = listingLabel(lang, metadata.title);
    const description = listingLabel(lang, metadata.description);
    const previousTitle = document.title;
    document.title = title;
    const tags = [
      ["link", "rel", "canonical", "href", metadata.url],
      ["meta", "name", "description", "content", description],
      ["meta", "property", "og:title", "content", title],
      ["meta", "property", "og:description", "content", description],
      ["meta", "property", "og:url", "content", metadata.url],
      ["meta", "property", "og:image", "content", !listing || listing.published ? metadata.image : ""],
      ["meta", "name", "robots", "content", import.meta.env.DEV ? "noindex, nofollow" : ""],
    ];
    const restore = tags.map(([type, key, name, attr, value]) => {
      const previous = document.head.querySelector(`${type}[${key}="${name}"]`);
      const element = document.createElement(type);
      element.setAttribute(key, name);
      element.setAttribute(attr, value);
      previous?.remove();
      if (value) document.head.append(element);
      return () => {
        element.remove();
        if (previous) document.head.append(previous);
      };
    });
    return () => {
      document.title = previousTitle;
      restore.forEach((reset) => reset());
    };
  }, [listing, lang]);

  return null;
}
